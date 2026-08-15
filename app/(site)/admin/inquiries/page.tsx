import type { Metadata } from "next";
import Link from "next/link";
import { MessageSquareText } from "lucide-react";

import InquiryDetailDialog from "@/components/admin/inquiry-detail-dialog";
import { Badge } from "@/components/ui/badge";
import {
  formatAdminDate,
  INQUIRY_STATUSES,
  INQUIRY_TYPES,
  type InquiryStatus,
  type InquiryType,
} from "@/lib/admin";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "문의관리" };

type AdminInquiriesPageProps = {
  searchParams: Promise<{ type?: string }>;
};

export default async function AdminInquiriesPage({
  searchParams,
}: AdminInquiriesPageProps) {
  const { type } = await searchParams;
  const selectedType =
    type && type in INQUIRY_TYPES ? (type as InquiryType) : null;
  const supabase = await createClient();
  let query = supabase
    .from("support_inquiries")
    .select(
      "id,type,email,title,site,content,status,admin_note,response,responded_at,created_at",
    )
    .order("created_at", { ascending: false });
  if (selectedType) query = query.eq("type", selectedType);
  const { data: inquiries, error } = await query;

  return (
    <section className="rounded-xl border bg-card p-6 sm:p-8">
      <MessageSquareText
        aria-hidden="true"
        className="size-6 text-emerald-600"
      />
      <h2 className="mt-5 font-cafe24 text-2xl font-bold">문의관리</h2>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">
        접수된 문의 내용과 처리 상태를 관리합니다.
      </p>
      <div className="mt-6 flex flex-wrap gap-2">
        <Link
          href="/admin/inquiries"
          className={`rounded-full border px-3 py-1.5 text-xs ${!selectedType ? "bg-brand border-brand text-background" : "hover:bg-brand hover:text-white hover:border-brand"}`}
        >
          전체
        </Link>
        {Object.entries(INQUIRY_TYPES).map(([value, label]) => (
          <Link
            key={value}
            href={`/admin/inquiries?type=${value}`}
            className={`rounded-full border px-3 py-1.5 text-xs ${selectedType === value ? "bg-brand border-brand text-background" : "hover:bg-brand hover:text-white hover:border-brand"}`}
          >
            {label}
          </Link>
        ))}
      </div>
      <div className="mt-5">
        {error ? (
          <p className="rounded-xl border border-dashed px-6 py-16 text-center text-sm text-destructive">
            문의 정보를 불러오지 못했습니다.
          </p>
        ) : !inquiries?.length ? (
          <p className="rounded-xl border border-dashed px-6 py-16 text-center text-sm text-muted-foreground">
            접수된 문의가 없습니다.
          </p>
        ) : (
          <ul className="space-y-3">
            {inquiries.map((inquiry) => (
              <li
                key={inquiry.id}
                className="rounded-xl border bg-background p-5 transition-colors hover:bg-muted/20"
              >
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge
                        variant="outline"
                        className={
                          inquiry.status === "resolved"
                            ? "border-blue-600 bg-blue-600 text-white dark:border-blue-500 dark:bg-blue-500 dark:text-white"
                            : "border-red-600 bg-red-600 text-white dark:border-red-500 dark:bg-red-500 dark:text-white"
                        }
                      >
                        {INQUIRY_STATUSES[inquiry.status as InquiryStatus] ??
                          "처리중"}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {formatAdminDate(inquiry.created_at)}
                      </span>
                    </div>
                    <p className="mt-3 truncate font-medium">{inquiry.title}</p>
                    <p className="mt-1 truncate text-xs text-muted-foreground">
                      {inquiry.email}
                    </p>
                  </div>
                  <div className="flex items-center justify-between gap-3 sm:justify-end">
                    <InquiryDetailDialog inquiry={inquiry} />
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
