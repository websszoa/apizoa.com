import type { Metadata } from "next";

import PageNews from "@/components/page/page-news";
import { NEWS_TYPES, type NewsType } from "@/lib/news";

export const metadata: Metadata = {
  title: "소식",
  description:
    "APIZOA 서비스 공지, 블로그, 업데이트와 뉴스레터를 확인해 보세요.",
  alternates: { canonical: "/news" },
};

type NewsPageProps = {
  searchParams: Promise<{ type?: string }>;
};

export default async function NewsPage({ searchParams }: NewsPageProps) {
  const params = await searchParams;
  const currentType = NEWS_TYPES.some((item) => item.type === params.type)
    ? (params.type as NewsType)
    : "notice";

  return <PageNews currentType={currentType} />;
}
