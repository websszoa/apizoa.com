import "server-only";

import { APP_CONTACT_EMAIL } from "@/lib/constants";

type SendAdminEmailOptions = {
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
  idempotencyKey: string;
};

export async function sendAdminEmail({
  subject,
  html,
  text,
  replyTo,
  idempotencyKey,
}: SendAdminEmailOptions) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("RESEND_API_KEY is not configured.");
    return false;
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "Idempotency-Key": idempotencyKey,
        "User-Agent": "APIZOA/1.0",
      },
      body: JSON.stringify({
        from: process.env.RESEND_FROM_EMAIL ?? "APIZOA <no-reply@apizoa.com>",
        to: [APP_CONTACT_EMAIL],
        subject,
        html,
        text,
        ...(replyTo ? { reply_to: replyTo } : {}),
      }),
      cache: "no-store",
    });

    if (!response.ok) {
      const message = await response.text();
      console.error(`Resend email failed (${response.status}):`, message);
      return false;
    }

    return true;
  } catch (error) {
    console.error("Resend email request failed:", error);
    return false;
  }
}
