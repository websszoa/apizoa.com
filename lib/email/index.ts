import "server-only";

import { sendAdminEmail } from "@/lib/email/send-email";
import {
  createInquiryEmail,
  createSignupEmail,
} from "@/lib/email/templates";

export async function sendSignupNotification(
  values: Parameters<typeof createSignupEmail>[0] & { userId: string },
) {
  const template = createSignupEmail(values);
  return sendAdminEmail({
    ...template,
    idempotencyKey: `signup-${values.userId}`,
  });
}

export async function sendInquiryNotification(
  values: Parameters<typeof createInquiryEmail>[0] & { inquiryId: string },
) {
  const template = createInquiryEmail(values);
  return sendAdminEmail({
    ...template,
    replyTo: values.email,
    idempotencyKey: `inquiry-${values.inquiryId}`,
  });
}
