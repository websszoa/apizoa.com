import Link from "next/link";
import { cn } from "@/lib/utils";
import { Heart } from "lucide-react";
import { API_CATALOG, API_CATEGORIES } from "@/lib/catalog";

export default function MainType() {
  return (
    <section className="border-b bg-muted/25 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="flex items-center gap-1 text-xs text-muted-foreground sm:text-sm">
              <Heart aria-hidden="true" className="size-4.5 text-emerald-500" />
              API 종류
            </span>
            <h2 className="mt-3 font-cafe24 text-3xl font-bold tracking-tight sm:text-5xl">
              필요한 분야부터 찾아보세요
            </h2>
            <p className="mt-4 text-sm leading-8 text-muted-foreground sm:text-[15px] sm:leading-6">
              서비스 목적에 맞는 API를 선택하고 제공 기능을 확인해보세요.
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {API_CATALOG.map((api) => {
            const Icon = api.icon;
            const category =
              API_CATEGORIES.find((item) => item.slug === api.category)?.name ??
              api.category;

            const card = (
              <article
                className={cn(
                  "h-full rounded-xl border bg-card p-5",
                  api.slug === "marathon" &&
                    "transition-all hover:-translate-y-0.5 hover:border-emerald-500/40 hover:shadow-md",
                )}
              >
                <div className="flex items-start justify-between gap-4">
                  <span
                    className={cn(
                      "flex size-11 items-center justify-center rounded-lg",
                      api.available
                        ? "bg-emerald-500/12 text-emerald-700 dark:text-emerald-400"
                        : "bg-muted text-muted-foreground",
                    )}
                  >
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <span
                    className={cn(
                      "rounded-full px-2.5 py-1 text-[10px] font-bold",
                      api.available
                        ? "bg-emerald-500/12 text-emerald-700 dark:text-emerald-400"
                        : "bg-muted text-muted-foreground",
                    )}
                  >
                    {api.available ? "제공 중" : "준비 중"}
                  </span>
                </div>
                <p className="mt-5 text-xs text-muted-foreground">
                  {api.provider} · {category}
                </p>
                <h3 className="mt-1 font-cafe24 text-xl font-bold">
                  {api.name}
                </h3>
                <p className="mt-2 min-h-10 font-anyvid text-sm leading-5 text-muted-foreground">
                  {api.description}
                </p>
              </article>
            );

            return api.slug === "marathon" ? (
              <Link
                key={api.slug}
                href="/apis/marathon"
                aria-label="마라톤 API 자세히 보기"
                className="rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/50"
              >
                {card}
              </Link>
            ) : (
              <div key={api.slug}>{card}</div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
