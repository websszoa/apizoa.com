"use client";

import { Eye, X } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatAdminDate } from "@/lib/admin";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export type AdminUserDetail = {
  id: string;
  email: string | null;
  full_name: string | null;
  avatar_url: string | null;
  provider: string | null;
  role: string;
  last_sign_in_at: string | null;
  created_at: string;
  updated_at: string;
};

export default function UserDetailDialog({ user }: { user: AdminUserDetail }) {
  const fields = [
    ["이메일", user.email || "-"],
    ["회원 ID", user.id],
    ["가입 방식", user.provider || "-"],
    ["최근 로그인", formatAdminDate(user.last_sign_in_at)],
    ["가입일", formatAdminDate(user.created_at)],
    ["정보 수정일", formatAdminDate(user.updated_at)],
  ];

  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button variant="outline" size="icon-sm" aria-label="회원 관리" />
        }
      >
        <Eye aria-hidden="true" />
        <span className="sr-only">회원 관리</span>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-cafe24 text-2xl text-emerald-600">
            회원 상세정보
          </DialogTitle>
          <DialogDescription>
            가입 회원의 계정 정보를 확인합니다.
          </DialogDescription>
        </DialogHeader>
        <div className="flex items-center gap-4 rounded-lg bg-muted p-4">
          <Avatar size="lg">
            {user.avatar_url && <AvatarImage src={user.avatar_url} alt="" />}
            <AvatarFallback>
              {(user.full_name ?? user.email ?? "U").slice(0, 1)}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1">
            <p className="truncate font-medium">
              {user.full_name || "이름 없음"}
            </p>
            <p className="truncate text-xs text-muted-foreground">
              {user.email}
            </p>
          </div>
          <Badge variant={user.role === "admin" ? "default" : "secondary"}>
            {user.role === "admin" ? "관리자" : "회원"}
          </Badge>
        </div>
        <dl className="divide-y rounded-lg border px-4">
          {fields.map(([label, value]) => (
            <div key={label} className="grid grid-cols-[100px_1fr] gap-4 py-3">
              <dt className="text-muted-foreground text-[13px]">{label}</dt>
              <dd className="min-w-0 break-all text-right text-[13px]">
                {value}
              </dd>
            </div>
          ))}
        </dl>
        <DialogFooter>
          <DialogClose render={<Button variant="destructive" />}>
            <X aria-hidden="true" />
            닫기
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
