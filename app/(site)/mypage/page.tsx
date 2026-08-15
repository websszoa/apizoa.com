import type { Metadata } from "next";
import Link from "next/link";
import {
  CalendarDays,
  CheckCircle2,
  Clock3,
  Mail,
  MessageSquareText,
  UserRound,
} from "lucide-react";
import { redirect } from "next/navigation";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { formatAdminDate, INQUIRY_TYPES, type InquiryType } from "@/lib/admin";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "마이페이지",
  description: "APIZOA 회원 정보와 문의 내역을 확인합니다.",
  robots: { index: false, follow: false },
};

export default async function MyPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/");

  const [{ data: profile }, { data: inquiries, error: inquiriesError }] =
    await Promise.all([
      supabase
        .from("profiles")
        .select(
          "id,email,full_name,avatar_url,provider,role,last_sign_in_at,created_at",
        )
        .eq("id", user.id)
        .maybeSingle(),
      supabase
        .from("support_inquiries")
        .select("id,type,title,status,created_at,response,responded_at")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false }),
    ]);

  const name =
    profile?.full_name ??
    user.user_metadata.full_name ??
    user.user_metadata.name ??
    "회원";
  const email = profile?.email ?? user.email ?? "-";
  const avatarUrl =
    profile?.avatar_url ??
    user.user_metadata.avatar_url ??
    user.user_metadata.picture;
  const inquiryCount = inquiries?.length ?? 0;
  const resolvedCount =
    inquiries?.filter((inquiry) => inquiry.status === "resolved").length ?? 0;
  const progressCount = inquiryCount - resolvedCount;

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="flex items-center gap-3">
        <span className="flex size-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600">
          <UserRound aria-hidden="true" className="size-5" />
        </span>
        <div>
          <p className="text-xs font-medium text-muted-foreground">MY PAGE</p>
          <h1 className="font-cafe24 text-3xl font-bold">마이페이지</h1>
        </div>
      </div>

      <div className="mt-8 grid items-start gap-6 lg:grid-cols-[340px_minmax(0,1fr)]">
        <aside className="overflow-hidden rounded-2xl border bg-card">
          <div className="h-24 bg-linear-to-r from-emerald-500 to-teal-500" />
          <div className="px-6 pb-7">
            <Avatar className="-mt-10 size-20 ring-4 ring-card">
              {avatarUrl && <AvatarImage src={avatarUrl} alt="" />}
              <AvatarFallback className="text-xl">{name.slice(0, 1)}</AvatarFallback>
            </Avatar>
            <div className="mt-4 flex items-center gap-2">
              <h2 className="truncate font-cafe24 text-2xl font-bold">{name}</h2>
              {profile?.role === "admin" && <Badge>관리자</Badge>}
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              APIZOA와 함께 필요한 데이터를 찾아보세요.
            </p>

            <dl className="mt-6 divide-y border-y text-sm">
              <div className="flex items-center gap-3 py-4">
                <Mail aria-hidden="true" className="size-4 text-muted-foreground" />
                <div className="min-w-0">
                  <dt className="text-xs text-muted-foreground">이메일</dt>
                  <dd className="mt-1 truncate">{email}</dd>
                </div>
              </div>
              <div className="flex items-center gap-3 py-4">
                <CalendarDays
                  aria-hidden="true"
                  className="size-4 text-muted-foreground"
                />
                <div>
                  <dt className="text-xs text-muted-foreground">가입일</dt>
                  <dd className="mt-1">
                    {formatAdminDate(profile?.created_at ?? user.created_at)}
                  </dd>
                </div>
              </div>
            </dl>
            <p className="mt-5 text-xs text-muted-foreground">
              가입 방식 · {profile?.provider ?? user.app_metadata.provider ?? "google"}
            </p>
          </div>
        </aside>

        <div className="min-w-0 space-y-6">
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-xl border bg-card p-4 sm:p-5">
              <MessageSquareText className="size-4 text-sky-600" aria-hidden="true" />
              <p className="mt-4 text-2xl font-bold">{inquiryCount}</p>
              <p className="mt-1 text-xs text-muted-foreground">전체 문의</p>
            </div>
            <div className="rounded-xl border bg-card p-4 sm:p-5">
              <Clock3 className="size-4 text-red-600" aria-hidden="true" />
              <p className="mt-4 text-2xl font-bold">{progressCount}</p>
              <p className="mt-1 text-xs text-muted-foreground">처리중</p>
            </div>
            <div className="rounded-xl border bg-card p-4 sm:p-5">
              <CheckCircle2 className="size-4 text-blue-600" aria-hidden="true" />
              <p className="mt-4 text-2xl font-bold">{resolvedCount}</p>
              <p className="mt-1 text-xs text-muted-foreground">답변완료</p>
            </div>
          </div>

          <section className="rounded-2xl border bg-card p-5 sm:p-7">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="font-cafe24 text-2xl font-bold">나의 문의</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  문의 처리 상태와 답변을 확인할 수 있습니다.
                </p>
              </div>
              <Link
                href="/support?type=inquiry"
                className="shrink-0 rounded-md bg-emerald-600 px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-emerald-700"
              >
                문의하기
              </Link>
            </div>

            <div className="mt-6">
              {inquiriesError ? (
                <p className="rounded-xl border border-dashed py-12 text-center text-sm text-destructive">
                  문의 내역을 불러오지 못했습니다.
                </p>
              ) : !inquiries?.length ? (
                <p className="rounded-xl border border-dashed py-12 text-center text-sm text-muted-foreground">
                  아직 등록한 문의가 없습니다.
                </p>
              ) : (
                <ul className="space-y-3">
                  {inquiries.map((inquiry) => {
                    const resolved = inquiry.status === "resolved";
                    return (
                      <li key={inquiry.id} className="rounded-xl border p-4 sm:p-5">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge variant="outline">
                            {INQUIRY_TYPES[inquiry.type as InquiryType] ?? "문의"}
                          </Badge>
                          <Badge
                            className={
                              resolved
                                ? "bg-blue-600 text-white"
                                : "bg-red-600 text-white"
                            }
                          >
                            {resolved ? "답변완료" : "처리중"}
                          </Badge>
                          <span className="ml-auto text-xs text-muted-foreground">
                            {formatAdminDate(inquiry.created_at)}
                          </span>
                        </div>
                        <p className="mt-3 font-medium">{inquiry.title}</p>
                        {resolved && inquiry.response && (
                          <div className="mt-4 rounded-lg bg-muted p-4">
                            <p className="text-xs font-medium text-emerald-600">
                              관리자 답변
                            </p>
                            <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-muted-foreground">
                              {inquiry.response}
                            </p>
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </section>
        </div>
      </div>
    </section>
  );
}
