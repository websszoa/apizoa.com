import Link from "next/link";
import { ArrowUpRight, CalendarDays } from "lucide-react";

import { NEWS_CONTENT, type NewsItem } from "@/lib/news";

type PageNewsContentProps = {
  items: NewsItem[];
};

export default function PageNewsContent({ items }: PageNewsContentProps) {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 sm:pb-24 lg:px-8">
      {items.length > 0 ? (
        <div className="divide-y border-y">
          {items.map((item) => (
            <article key={item.slug}>
              <Link
                href={`/news/${item.slug}`}
                className="group grid gap-4 py-7 transition-colors hover:bg-muted/30 sm:grid-cols-[140px_minmax(0,1fr)_auto] sm:items-center sm:px-4"
              >
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <CalendarDays aria-hidden="true" className="size-4" />
                  <time dateTime={item.date}>{item.date}</time>
                </div>
                <div className="min-w-0">
                  <h3 className="font-cafe24 text-xl font-bold sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted-foreground sm:text-[15px]">
                    {item.description}
                  </p>
                </div>
                <ArrowUpRight
                  aria-hidden="true"
                  className="hidden size-5 text-muted-foreground transition-transform duration-200 ease-out group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-emerald-600 sm:block"
                />
              </Link>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border bg-muted/20 px-6 py-20 text-center">
          <h3 className="font-cafe24 text-2xl font-bold">
            {NEWS_CONTENT.emptyTitle}
          </h3>
          <p className="mt-4 text-sm text-muted-foreground">
            {NEWS_CONTENT.emptyDescription}
          </p>
        </div>
      )}
    </section>
  );
}
