"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { createClient } from "@/lib/supabase/server";

const RESPONSE_SCHEMA = z
  .object({
    id: z.uuid(),
    status: z.enum(["in_progress", "resolved"]),
    response: z.string().trim().max(5000),
    adminNote: z.string().trim().max(2000),
  })
  .refine(
    (value) => value.status !== "resolved" || value.response.length >= 2,
    {
      message: "답변완료 상태에서는 답변을 2자 이상 입력해 주세요.",
    },
  );

async function getAdminClient() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .maybeSingle();
  if (profile?.role !== "admin") return null;
  return { supabase, user };
}

export async function saveInquiryResponse(id: string, formData: FormData) {
  const parsed = RESPONSE_SCHEMA.safeParse({
    id,
    status: formData.get("status"),
    response: formData.get("response"),
    adminNote: formData.get("adminNote"),
  });
  if (!parsed.success) {
    return {
      success: false,
      message: "답변완료 상태에서는 답변을 2자 이상 입력해 주세요.",
    };
  }

  const admin = await getAdminClient();
  if (!admin) {
    return { success: false, message: "관리자 권한을 확인할 수 없습니다." };
  }

  const { error } = await admin.supabase
    .from("support_inquiries")
    .update({
      response: parsed.data.response || null,
      admin_note: parsed.data.adminNote || null,
      status: parsed.data.status,
      responded_at:
        parsed.data.status === "resolved" ? new Date().toISOString() : null,
      responded_by:
        parsed.data.status === "resolved" ? admin.user.id : null,
    })
    .eq("id", parsed.data.id);

  if (error) {
    return { success: false, message: "답변을 저장하지 못했습니다." };
  }

  revalidatePath("/admin/inquiries");
  return { success: true };
}
