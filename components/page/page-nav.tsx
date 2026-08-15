import Link from "next/link";
import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

type PageNavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
};

type PageNavProps = {
  ariaLabel: string;
  currentHref: string;
  items: PageNavItem[];
};

export default function PageNav({
  ariaLabel,
  currentHref,
  items,
}: PageNavProps) {
  return (
    <nav
      aria-label={ariaLabel}
      className="sticky top-16 z-40 border-b bg-background/95 backdrop-blur"
    >
      <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-2 sm:flex">
          {items.map((item) => {
            const Icon = item.icon;
            const isActive = currentHref === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                scroll={false}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "inline-flex min-w-0 items-center justify-center gap-2 rounded bg-muted px-3 py-2 text-sm font-medium transition-colors sm:shrink-0 sm:px-4",
                  isActive
                    ? "bg-emerald-500 text-white"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                <Icon aria-hidden="true" className="size-4" />
                {item.label}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
