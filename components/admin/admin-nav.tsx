"use client";

import { MessageSquareText, UsersRound } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

const ADMIN_NAVIGATION = [
  { label: "회원관리", href: "/admin/users", icon: UsersRound },
  { label: "문의관리", href: "/admin/inquiries", icon: MessageSquareText },
];

export default function AdminNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="관리자 메뉴">
      <ul className="space-y-1">
        {ADMIN_NAVIGATION.map((item) => {
          const Icon = item.icon;
          const isCurrent = pathname === item.href;

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isCurrent ? "page" : undefined}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  isCurrent
                    ? "bg-emerald-500 text-white"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                <Icon aria-hidden="true" className="size-4" />
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
