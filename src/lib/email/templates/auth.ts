import "server-only";

import {
  renderLayout,
  renderText,
  renderButton,
  renderPanel,
  escapeHtml,
} from "@/lib/email/templates/layout";
import { emailConfig, emailUrl } from "@/lib/email/config";
import type { EmailMessage } from "@/lib/email/types";

/** First name only — emails read warmer without a surname. */
function firstName(name: string | null): string {
  const first = (name ?? "").trim().split(/\s+/)[0];
  return first || "there";
}

const SECURITY_NOTE = `${emailConfig.brand} will never ask for your password by email.`;

export function verifyEmailTemplate(args: {
  to: string;
  name: string | null;
  token: string;
  expiresMinutes: number;
}): EmailMessage {
  const link = emailUrl(`/verify-email?token=${encodeURIComponent(args.token)}`);
  const greeting = firstName(args.name);

  return {
    to: args.to,
    subject: `Confirm your email for ${emailConfig.brand}`,
    html: renderLayout({
      preheader: `One quick step and your account is ready.`,
      heading: `Welcome to ${emailConfig.brand}`,
      body: `
        <p style="margin:0 0 14px;">Hi ${escapeHtml(greeting)},</p>
        <p style="margin:0 0 14px;">
          Thanks for joining ${escapeHtml(emailConfig.brand)}. Press the button to confirm your email, and you're ready to start.
        </p>
        ${renderButton({ label: "Confirm my email", url: link })}
        <p style="margin:0 0 14px;font-size:13px;color:#6f6a75;">
          This link expires in ${args.expiresMinutes} minutes and can be used once.
        </p>
        <p style="margin:0;font-size:13px;color:#6f6a75;">
          Didn't sign up? You can ignore this email.
        </p>`,
    }),
    text: renderText(`Welcome to ${emailConfig.brand}`, [
      `Hi ${greeting},`,
      "",
      `Thanks for joining ${emailConfig.brand}. Open this link to confirm your email:`,
      link,
      "",
      `This link expires in ${args.expiresMinutes} minutes and can be used once.`,
      "Didn't sign up? You can ignore this email.",
    ]),
  };
}

export function welcomeTemplate(args: {
  to: string;
  name: string | null;
}): EmailMessage {
  const greeting = firstName(args.name);
  const shopUrl = emailUrl("/shop");

  return {
    to: args.to,
    subject: `Welcome to ${emailConfig.brand}`,
    html: renderLayout({
      preheader: "Pick your first project.",
      heading: "Your account is ready",
      body: `
        <p style="margin:0 0 14px;">Hi ${escapeHtml(greeting)},</p>
        <p style="margin:0 0 14px;">
          Your ${escapeHtml(emailConfig.brand)} account is ready. Every file you buy will stay in your account, so you can download it again any time.
        </p>
        <p style="margin:0 0 14px;">
          New to crochet? Start with our <a href="${escapeHtml(emailUrl("/learn"))}" style="color:#6d43c9;">free guides</a>.
        </p>
        ${renderButton({ label: "Find your first project", url: shopUrl })}
        <p style="margin:0;font-size:13px;color:#6f6a75;">
          Need a hand with anything? Just reply to this email.
        </p>`,
    }),
    text: renderText("Your account is ready", [
      `Hi ${greeting},`,
      "",
      `Your ${emailConfig.brand} account is ready.`,
      "Every file you buy will stay in your account, so you can download it again any time.",
      "",
      `Find your first project: ${shopUrl}`, `New to crochet? Free guides: ${emailUrl("/learn")}`,
    ]),
  };
}

export function resetPasswordTemplate(args: {
  to: string;
  name: string | null;
  token: string;
  expiresMinutes: number;
}): EmailMessage {
  const link = emailUrl(`/reset-password?token=${encodeURIComponent(args.token)}`);
  const greeting = firstName(args.name);

  return {
    to: args.to,
    subject: `Reset your ${emailConfig.brand} password`,
    html: renderLayout({
      preheader: "Choose a new password with this link.",
      heading: "Reset your password",
      body: `
        <p style="margin:0 0 14px;">Hi ${escapeHtml(greeting)},</p>
        <p style="margin:0 0 14px;">
          Forgot your password? Press the button to choose a new one.
        </p>
        ${renderButton({ label: "Choose a new password", url: link })}
        <p style="margin:0 0 14px;font-size:13px;color:#6f6a75;">
          This link expires in ${args.expiresMinutes} minutes and can be used once.
        </p>
        ${renderPanel(`
          <p style="margin:0;font-family:Helvetica,Arial,sans-serif;font-size:13px;line-height:1.6;color:#15121a;">
            Didn't ask for this? You can ignore this email. Your password will not change. ${escapeHtml(SECURITY_NOTE)}
          </p>`)}`,
    }),
    text: renderText("Reset your password", [
      `Hi ${greeting},`,
      "",
      `Forgot your ${emailConfig.brand} password? Open this link to choose a new one:`,
      link,
      "",
      `This link expires in ${args.expiresMinutes} minutes and can be used once.`,
      "Didn't ask for this? You can ignore this email. Your password will not change.",
      SECURITY_NOTE,
    ]),
  };
}

export function passwordChangedTemplate(args: {
  to: string;
  name: string | null;
}): EmailMessage {
  const greeting = firstName(args.name);
  const supportUrl = emailUrl("/contact");

  return {
    to: args.to,
    subject: `Your ${emailConfig.brand} password was changed`,
    html: renderLayout({
      preheader: "Was this you?",
      heading: "Your password was changed",
      body: `
        <p style="margin:0 0 14px;">Hi ${escapeHtml(greeting)},</p>
        <p style="margin:0 0 14px;">
          You have a new password for ${escapeHtml(emailConfig.brand)}. We logged you out on all other devices.
        </p>
        <p style="margin:0 0 14px;">If this was you, there is nothing else to do.</p>
        ${renderPanel(`
          <p style="margin:0;font-family:Helvetica,Arial,sans-serif;font-size:13px;line-height:1.6;color:#15121a;">
            <strong>Didn't do this?</strong> Tell us right away and we will help you protect your account.
          </p>`)}
        ${renderButton({ label: "Get help", url: supportUrl })}`,
    }),
    text: renderText("Your password was changed", [
      `Hi ${greeting},`,
      "",
      `You have a new password for ${emailConfig.brand}.`,
      "We logged you out on all other devices.",
      "",
      "If this was you, there is nothing else to do.",
      `If it wasn't you, tell us right away: ${supportUrl}`,
    ]),
  };
}
