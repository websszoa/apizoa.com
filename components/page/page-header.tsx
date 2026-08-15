"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight } from "lucide-react";
import type { User } from "@supabase/supabase-js";
import DialogLogin from "@/components/dialog/dialog-login";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { APP_NAME } from "@/lib/constants";
import {
  HEADER_MENU,
  MEMBER_NAVIGATION,
  SHEET_NAVIGATION,
} from "@/lib/navigation";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

export default function PageHeader() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const supabase = createClient();

    void supabase.auth.getUser().then(({ data }) => {
      setUser(data.user);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const avatarUrl =
    typeof user?.user_metadata.avatar_url === "string"
      ? user.user_metadata.avatar_url
      : typeof user?.user_metadata.picture === "string"
        ? user.user_metadata.picture
        : null;
  const displayName =
    typeof user?.user_metadata.full_name === "string"
      ? user.user_metadata.full_name
      : typeof user?.user_metadata.name === "string"
        ? user.user_metadata.name
        : APP_NAME;
  const sheetNavigation = user
    ? [...SHEET_NAVIGATION, MEMBER_NAVIGATION]
    : SHEET_NAVIGATION;

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    setUser(null);
    setIsOpen(false);
  }

  return (
    <header
      id="site-header"
      className="sticky top-0 z-40 w-full border-b border-gray-400/20 bg-background"
    >
      <div className="mx-auto flex h-14 w-full max-w-7xl items-center gap-6 px-4 sm:h-16 sm:px-6 lg:gap-10 lg:px-8">
        <Link
          href="/"
          aria-label={`${APP_NAME} 홈`}
          className="inline-flex shrink-0 items-center rounded-md py-1 font-cafe24 text-2xl leading-none font-black transition-colors duration-100 focus-visible:text-emerald-600 focus-visible:outline-none"
        >
          <span className="-translate-y-[3px] text-brand">{APP_NAME}</span>
        </Link>

        <nav
          aria-label="주요 메뉴"
          className="hidden items-center gap-1 md:flex"
        >
          {HEADER_MENU.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger
            render={
              <Button
                type="button"
                aria-expanded={isOpen}
                aria-haspopup="dialog"
                aria-label={user ? `${displayName} 메뉴 열기` : undefined}
                className={cn(
                  "ml-auto",
                  user
                    ? "size-10 overflow-hidden rounded-full border border-emerald-600/20 bg-emerald-500/10 p-0 hover:bg-emerald-500/20"
                    : "bg-emerald-600 px-4 text-white hover:bg-emerald-700 sm:h-10 sm:px-5",
                )}
              />
            }
          >
            {user ? (
              <Avatar className="size-full">
                <AvatarImage src={avatarUrl ?? undefined} alt="" />
                <AvatarFallback className="bg-emerald-500/10 font-paperlogy text-emerald-700">
                  {displayName.charAt(0)}
                </AvatarFallback>
              </Avatar>
            ) : (
              "시작하기"
            )}
          </SheetTrigger>

          <SheetContent>
            <SheetHeader className="relative z-20 border-b border-brand/10 bg-popover">
              <SheetTitle className="flex items-center gap-2 text-xl font-semibold uppercase text-brand">
                <span>{APP_NAME}</span>
                {user ? (
                  <Button
                    type="button"
                    variant="destructive"
                    size="sm"
                    onClick={handleLogout}
                    className="mt-1 h-6 rounded-full px-2.5 font-paperlogy text-xs font-normal normal-case"
                  >
                    로그아웃
                  </Button>
                ) : (
                  <DialogLogin compact />
                )}
              </SheetTitle>
              <SheetDescription className="sr-only">
                메뉴와 서비스 정보를 확인할 수 있습니다.
              </SheetDescription>
            </SheetHeader>

            <div className="relative z-10 -mt-4 border-b border-brand/5 bg-brand/5 p-4">
              <div className="relative py-2 text-center">
                <div className="mb-2 flex justify-center">
                  <Avatar className="size-16 border-2 border-brand/10">
                    <AvatarImage
                      src="/face/face01.webp"
                      alt="프로필 이미지"
                      className="bg-brand/10"
                    />
                    <AvatarFallback className="bg-brand/10 pt-1 font-paperlogy text-3xl text-brand">
                      {APP_NAME.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                </div>
                <p className="mb-1 font-paperlogy text-lg text-gray-900">
                  환영합니다!
                </p>
                <p className="truncate font-anyvid text-sm text-muted-foreground">
                  {APP_NAME}의 다양한 API 정보를 확인해보세요.
                </p>
              </div>
            </div>

            <ScrollArea className="relative z-0 -mt-2 mb-12 h-[calc(100vh-400px)] flex-1">
              <nav aria-label="사이드 메뉴" className="mt-1 space-y-1">
                {sheetNavigation.map((group, groupIndex) => (
                  <div key={groupIndex}>
                    {groupIndex > 0 && <Separator className="my-3" />}
                    {group.map((item) => {
                      const itemPath = item.href.split("?")[0];
                      const isCurrent = pathname === itemPath;
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          prefetch
                          aria-current={isCurrent ? "page" : undefined}
                          onClick={() => setIsOpen(false)}
                          className={cn(
                            "mx-2 flex items-center justify-between gap-3 rounded-md px-4 py-3 text-sm transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                            isCurrent
                              ? "bg-brand/5 text-brand"
                              : "text-muted-foreground hover:bg-brand/10 hover:text-brand",
                          )}
                        >
                          <span className="flex items-center gap-3">
                            <Icon
                              className="size-4 shrink-0"
                              aria-hidden="true"
                            />
                            <span className="font-anyvid">{item.label}</span>
                          </span>
                          <ChevronRight className="size-4" aria-hidden="true" />
                        </Link>
                      );
                    })}
                  </div>
                ))}
              </nav>
            </ScrollArea>

            <div className="absolute inset-x-0 bottom-0 bg-gray-50 py-3 text-center">
              <p className="mb-1 font-nanumNeo text-xs text-gray-500">
                {APP_NAME} v2.00
              </p>
              <p className="font-nanum text-xs text-gray-500">
                made with love and care.
              </p>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
