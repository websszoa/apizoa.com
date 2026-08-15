import type { Metadata } from "next";
import { UsersRound } from "lucide-react";
import { formatAdminDate } from "@/lib/admin";
import { createClient } from "@/lib/supabase/server";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

import UserDetailDialog from "@/components/admin/user-detail-dialog";

export const metadata: Metadata = { title: "회원관리" };

export default async function AdminUsersPage() {
  const supabase = await createClient();
  const { data: users, error } = await supabase
    .from("profiles")
    .select(
      "id,email,full_name,avatar_url,provider,role,last_sign_in_at,created_at,updated_at",
    )
    .order("created_at", { ascending: false });

  return (
    <section className="rounded-xl border bg-card p-6 sm:p-8">
      <UsersRound aria-hidden="true" className="size-6 text-emerald-600" />
      <h2 className="mt-5 font-cafe24 text-2xl font-bold">회원관리</h2>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">
        가입한 회원과 로그인 정보를 확인합니다. 총{" "}
        <span className="text-brand">{users?.length ?? 0}</span>명
      </p>
      <div className="mt-8">
        {error ? (
          <p className="rounded-xl border border-dashed px-6 py-16 text-center text-sm text-destructive">
            회원 정보를 불러오지 못했습니다.
          </p>
        ) : !users?.length ? (
          <p className="rounded-xl border border-dashed px-6 py-16 text-center text-sm text-muted-foreground">
            등록된 회원이 없습니다.
          </p>
        ) : (
          <ul className="space-y-3">
            {users.map((user) => (
              <li
                key={user.id}
                className="flex flex-col gap-5 rounded-xl border bg-background p-5 transition-colors hover:bg-muted/20 sm:flex-row sm:items-center"
              >
                <div className="flex min-w-0 flex-1 items-center gap-4">
                  <Avatar size="lg">
                    {user.avatar_url && (
                      <AvatarImage src={user.avatar_url} alt="" />
                    )}
                    <AvatarFallback>
                      {(user.full_name ?? user.email ?? "U").slice(0, 1)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="truncate font-medium">
                        {user.full_name || "이름 없음"}
                      </p>
                      <Badge
                        variant={
                          user.role === "admin" ? "default" : "destructive"
                        }
                      >
                        {user.role === "admin" ? "관리자" : "회원"}
                      </Badge>
                    </div>
                    <p className="mt-1 truncate text-xs text-muted-foreground">
                      {user.email}
                    </p>
                  </div>
                </div>
                <dl className="grid grid-cols-2 gap-x-6 gap-y-3 text-xs sm:flex sm:items-center sm:gap-8">
                  <div>
                    <dt className="text-muted-foreground">가입 방식</dt>
                    <dd className="mt-1 font-medium">{user.provider || "-"}</dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">최근 로그인</dt>
                    <dd className="mt-1 whitespace-nowrap font-medium">
                      {formatAdminDate(user.last_sign_in_at)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">가입일</dt>
                    <dd className="mt-1 whitespace-nowrap font-medium">
                      {formatAdminDate(user.created_at)}
                    </dd>
                  </div>
                </dl>
                <div className="self-end sm:self-auto">
                  <UserDetailDialog user={user} />
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
