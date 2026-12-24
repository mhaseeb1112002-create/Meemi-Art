import type { Metadata } from "next";
import { Suspense } from "react";

import { LoginForm } from "@/components/auth/login-form";
import { PlumAuthShell } from "@/components/auth/plum-auth";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to your Meemi Art account.",
  robots: { index: false, follow: false },
};

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  // Sent here from checkout: say why, and that the cart is safe.
  const paying = (await searchParams).callbackUrl === "/checkout";

  return (
    <PlumAuthShell
      title={paying ? "Almost there" : "Log in"}
      subtitle={
        paying
          ? "Log in or create a free account to pay. Your cart is saved, and your files stay in your account."
          : "Welcome back. Log in to find your downloads, orders and saved patterns."
      }
    >
      <Suspense fallback={<Skeleton className="h-64 w-full rounded-[12px]" />}>
        <LoginForm />
      </Suspense>
    </PlumAuthShell>
  );
}
