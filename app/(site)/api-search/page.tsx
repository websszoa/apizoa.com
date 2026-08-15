import type { Metadata } from "next";

import PageSearch from "@/components/page/page-search";

export const metadata: Metadata = {
  title: "API 검색",
  description:
    "다양한 분야의 데이터 API를 살펴보고 필요한 서비스를 찾아보세요.",
  alternates: { canonical: "/api-search" },
};

type ApiSearchPageProps = {
  searchParams: Promise<{ type?: string }>;
};

export default async function ApiSearchPage({
  searchParams,
}: ApiSearchPageProps) {
  const { type } = await searchParams;
  const currentType = ["category", "recommended"].includes(type ?? "")
    ? (type as "category" | "recommended")
    : "search";

  return <PageSearch currentType={currentType} />;
}
