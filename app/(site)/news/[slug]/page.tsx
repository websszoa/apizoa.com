import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays, Newspaper } from "lucide-react";

import PageNav from "@/components/page/page-nav";
import PageTitle from "@/components/page/page-title";
import PageToc from "@/components/page/page-toc";
import {
  getNewsTableOfContents,
  NEWS_CONTENT,
  NEWS_ITEMS,
  NEWS_TYPES,
} from "@/lib/news";
import { APP_NAME, APP_SITE_URL } from "@/lib/constants";

type NewsDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return NEWS_ITEMS.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: NewsDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = NEWS_ITEMS.find((news) => news.slug === slug);

  if (!item) return {};

  return {
    title: item.title,
    description: item.description,
    alternates: { canonical: `/news/${item.slug}` },
    openGraph: {
      type: "article",
      url: `/news/${item.slug}`,
      title: item.title,
      description: item.description,
      siteName: APP_NAME,
      publishedTime: `${item.date}T00:00:00+09:00`,
    },
    twitter: {
      card: "summary",
      title: item.title,
      description: item.description,
    },
  };
}

export default async function NewsDetailPage({ params }: NewsDetailPageProps) {
  const { slug } = await params;
  const item = NEWS_ITEMS.find((news) => news.slug === slug);

  if (!item) notFound();

  const category = NEWS_TYPES.find((type) => type.type === item.type);
  const categoryItems = NEWS_ITEMS.filter((news) => news.type === item.type);
  const tableOfContents = await getNewsTableOfContents(item.type, item.slug);
  const Content = item.Content;
  const articleStructuredData = {
    "@context": "https://schema.org",
    "@type": item.type === "blog" ? "BlogPosting" : "Article",
    headline: item.title,
    description: item.description,
    datePublished: item.date,
    dateModified: item.date,
    mainEntityOfPage: `${APP_SITE_URL}/news/${item.slug}`,
    author: { "@type": "Organization", name: APP_NAME },
    publisher: {
      "@type": "Organization",
      name: APP_NAME,
      logo: {
        "@type": "ImageObject",
        url: `${APP_SITE_URL}/icons/icon512.png`,
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleStructuredData).replace(/</g, "\\u003c"),
        }}
      />
      <PageTitle
        badge={NEWS_CONTENT.badge}
        title={NEWS_CONTENT.heroTitle}
        description={NEWS_CONTENT.heroDescription}
      />
      <PageNav
        ariaLabel={NEWS_CONTENT.navigationLabel}
        currentHref={category?.href ?? NEWS_TYPES[0].href}
        items={NEWS_TYPES}
      />
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-[280px_minmax(0,1fr)]">
          <aside className="rounded-xl border bg-card p-5 lg:sticky lg:top-36">
            <h2 className="flex items-center gap-2 border-b pb-4 font-cafe24 text-lg font-bold">
              <Newspaper aria-hidden="true" className="size-5" />
              {category?.label} 목록
            </h2>
            <ol className="mt-3 space-y-1">
              {categoryItems.map((news) => (
                <li key={news.slug}>
                  <Link
                    href={`/news/${news.slug}`}
                    aria-current={news.slug === item.slug ? "page" : undefined}
                    className={
                      news.slug === item.slug
                        ? "block rounded-lg bg-emerald-500/10 px-3 py-2.5 text-sm font-medium leading-5 text-emerald-700"
                        : "block rounded-lg px-3 py-2.5 text-sm leading-5 text-muted-foreground transition-colors hover:bg-emerald-500/10 hover:text-emerald-700"
                    }
                  >
                    {news.title}
                  </Link>
                </li>
              ))}
            </ol>
            <PageToc items={tableOfContents} />
          </aside>

          <article className="min-w-0">
            <p className="text-sm font-bold text-emerald-600">
              {category?.label}
            </p>
            <h1 className="mt-3 font-cafe24 text-3xl font-bold sm:text-4xl">
              {item.title}
            </h1>
            <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-[15px]">
              {item.description}
            </p>
            <div className="mt-5 flex items-center gap-2 border-b pb-8 text-xs text-muted-foreground">
              <CalendarDays aria-hidden="true" className="size-4" />
              <time dateTime={item.date}>{item.date}</time>
            </div>
            <div className="pt-10 pb-[40vh] text-sm leading-8 text-muted-foreground sm:text-[15px]">
              <Content />
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
