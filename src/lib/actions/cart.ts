"use server";

import { revalidatePath } from "next/cache";

import { prisma } from "@/lib/prisma";
import { trackAfterResponse } from "@/lib/analytics/events";
import { getCurrentUser } from "@/lib/auth-guards";
import { getOrCreateCartId, getCart } from "@/lib/cart/cart-service";
import { validateCoupon, setAppliedCoupon, clearAppliedCoupon } from "@/lib/cart/coupon";
import { addToCartSchema, updateCartItemSchema, couponCodeSchema } from "@/lib/validations/commerce";
import { commerceConfig } from "@/lib/config";

export type ActionResult<T = undefined> =
  | ({ ok: true } & (T extends undefined ? { data?: undefined } : { data: T }))
  | { ok: false; error: string };

function fail(error: string): { ok: false; error: string } {
  return { ok: false, error };
}

/**
 * Whether a product can be bought right now.
 *
 * There is no stock to check — a file can be sold any number of times. What
 * can go wrong is a product that has been unpublished, or one whose digital
 * asset is missing, which would leave the buyer with nothing to download.
 */
async function findSellable(productId: string): Promise<AddedItem | null> {
  const product = await prisma.product.findUnique({
    where: { id: productId },
    select: {
      isActive: true,
      slug: true,
      name: true,
      priceCents: true,
      asset: { select: { id: true } },
    },
  });

  if (!product?.isActive || !product.asset) return null;
  return { slug: product.slug, name: product.name, priceCents: product.priceCents };
}

/** What went into the bag, for the browser's `add_to_cart` event. */
export type AddedItem = { slug: string; name: string; priceCents: number };

/**
 * Add one of a product to the bag, named by its slug.
 *
 * For Ask Meemi's result cards, which are keyed and linked by slug and never
 * carry a database id. It resolves the slug here and then goes through
 * `addToCart`, so every rule — sellable, quantity cap, analytics — is the same
 * ones the shop's own buttons use.
 */
export async function addToCartBySlug(input: {
  slug: string;
}): Promise<ActionResult<{ itemCount: number; added?: AddedItem }>> {
  const slug = typeof input?.slug === "string" ? input.slug.slice(0, 200) : "";
  if (!slug) return fail("That item is no longer available.");

  const product = await prisma.product.findUnique({ where: { slug }, select: { id: true } });
  if (!product) return fail("That item is no longer available.");

  return addToCart({ productId: product.id, quantity: 1 });
}

export async function addToCart(input: {
  productId: string;
  quantity: number;
}): Promise<ActionResult<{ itemCount: number; alreadyInCart?: boolean; added?: AddedItem }>> {
  const parsed = addToCartSchema.safeParse(input);
  if (!parsed.success) {
    return fail(parsed.error.issues[0]?.message ?? "That selection isn't valid.");
  }

  const { productId, quantity } = parsed.data;

  const item = await findSellable(productId);
  if (!item) {
    return fail("That item is no longer available.");
  }

  const cartId = await getOrCreateCartId();

  const existing = await prisma.cartItem.findUnique({
    where: { cartId_productId: { cartId, productId } },
    select: { quantity: true },
  });

  const desired = (existing?.quantity ?? 0) + quantity;
  const capped = Math.min(desired, commerceConfig.maxQuantityPerItem);

  // Already in the cart is what the shopper asked for, not an error: the cart
  // opens, or checkout continues, with the one copy they need.
  if (existing && existing.quantity >= capped) {
    const current = await prisma.cartItem.aggregate({ where: { cartId }, _sum: { quantity: true } });
    return { ok: true, data: { itemCount: current._sum.quantity ?? 0, alreadyInCart: true } };
  }

  await prisma.cartItem.upsert({
    where: { cartId_productId: { cartId, productId } },
    create: { cartId, productId, quantity: capped },
    update: { quantity: capped },
  });

  // Recorded after the response, and only now that the item is in the cart.
  // A failure here is logged and ignored — it can never undo the add.
  const added = capped - (existing?.quantity ?? 0);
  trackAfterResponse(async () => ({
    type: "ADD_TO_CART",
    productId,
    quantity: added,
    userId: (await getCurrentUser())?.id ?? null,
  }));

  revalidatePath("/cart");
  revalidatePath("/checkout");

  const cart = await prisma.cartItem.aggregate({
    where: { cartId },
    _sum: { quantity: true },
  });

  return { ok: true, data: { itemCount: cart._sum.quantity ?? 0, added: item } };
}

export async function updateCartItem(input: {
  itemId: string;
  quantity: number;
}): Promise<ActionResult> {
  const parsed = updateCartItemSchema.safeParse(input);
  if (!parsed.success) {
    return fail(parsed.error.issues[0]?.message ?? "That quantity isn't valid.");
  }

  const { itemId, quantity } = parsed.data;
  const cartId = await getOrCreateCartId();

  // Scope by cart id so one shopper cannot mutate another's line.
  const item = await prisma.cartItem.findFirst({
    where: { id: itemId, cartId },
    select: { id: true, productId: true },
  });
  if (!item) return fail("That item is no longer in your cart.");

  if (quantity === 0) {
    await prisma.cartItem.delete({ where: { id: item.id } });
    revalidatePath("/cart");
    revalidatePath("/checkout");
    return { ok: true };
  }

  if (!(await findSellable(item.productId))) {
    await prisma.cartItem.delete({ where: { id: item.id } });
    revalidatePath("/cart");
    return fail("That item is no longer available and has been removed from your cart.");
  }

  await prisma.cartItem.update({ where: { id: item.id }, data: { quantity } });
  revalidatePath("/cart");
  revalidatePath("/checkout");
  return { ok: true };
}

export async function removeCartItem(itemId: string): Promise<ActionResult> {
  const cartId = await getOrCreateCartId();

  const item = await prisma.cartItem.findFirst({
    where: { id: itemId, cartId },
    select: { id: true },
  });
  if (!item) return fail("That item is no longer in your cart.");

  await prisma.cartItem.delete({ where: { id: item.id } });
  revalidatePath("/cart");
  revalidatePath("/checkout");
  return { ok: true };
}

export async function clearCart(): Promise<ActionResult> {
  const cartId = await getOrCreateCartId();
  await prisma.cartItem.deleteMany({ where: { cartId } });
  await clearAppliedCoupon();
  revalidatePath("/cart");
  return { ok: true };
}

export async function applyCoupon(code: string): Promise<ActionResult<{ code: string }>> {
  const parsed = couponCodeSchema.safeParse(code);
  if (!parsed.success) {
    return fail(parsed.error.issues[0]?.message ?? "Enter a coupon code.");
  }

  const cart = await getCart();
  if (cart.lines.length === 0) return fail("Add something to your cart first.");

  const result = await validateCoupon(parsed.data, cart.totals.subtotalCents);
  if (!result.ok) return fail(result.error);

  await setAppliedCoupon(result.coupon.code);
  revalidatePath("/cart");
  revalidatePath("/checkout");

  return { ok: true, data: { code: result.coupon.code } };
}

export async function removeCoupon(): Promise<ActionResult> {
  await clearAppliedCoupon();
  revalidatePath("/cart");
  revalidatePath("/checkout");
  return { ok: true };
}
