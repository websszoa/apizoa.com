"use server";

import { z } from "zod";

import { createClient } from "@/lib/supabase/server";
import { SUPPORT_FORM_SCHEMA } from "@/lib/support";
import { sendInquiryNotification } from "@/lib/email";

const SUPPORT_TYPE_LABELS = {
  inquiry: "문의사항",
  registration: "등록문의",
  report: "불편신고",
  revision: "수정요청",
} as const;

const SUPPORT_TYPE_SCHEMA = z.enum([
  "inquiry",
  "registration",
  "report",
  "revision",
]);

export type SubmitSupportResult =
  | { success: true }
  | { success: false; message: string };

export async function submitSupportInquiry(
  type: string,
  values: unknown,
): Promise<SubmitSupportResult> {
  const parsedType = SUPPORT_TYPE_SCHEMA.safeParse(type);
  const parsedValues = SUPPORT_FORM_SCHEMA.safeParse(values);

  if (!parsedType.success || !parsedValues.success) {
    return { success: false, message: "입력한 내용을 다시 확인해 주세요." };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const { email, title, site, content } = parsedValues.data;
  const inquiryId = crypto.randomUUID();
  const { error } = await supabase.from("support_inquiries").insert({
    id: inquiryId,
    user_id: user?.id ?? null,
    type: parsedType.data,
    email,
    title,
    site: site || null,
    content,
    privacy_accepted_at: new Date().toISOString(),
    status: "in_progress",
  });

  if (error) {
    console.error("Failed to submit support inquiry:", error.message);
    return {
      success: false,
      message: "문의 접수에 실패했습니다. 잠시 후 다시 시도해 주세요.",
    };
  }

  await sendInquiryNotification({
    inquiryId,
    type: SUPPORT_TYPE_LABELS[parsedType.data],
    email,
    title,
    site,
    content,
    receivedAt: new Intl.DateTimeFormat("ko-KR", {
      dateStyle: "long",
      timeStyle: "short",
      timeZone: "Asia/Seoul",
    }).format(new Date()),
  });

  return { success: true };
}
