import { LayoutGrid, Search, Sparkles } from "lucide-react";

import PageTitle from "@/components/page/page-title";
import PageNav from "@/components/page/page-nav";
import PageSearchContent from "@/components/page/page-search-content";
import PageSectionTitle from "@/components/page/page-section-title";
import { CATALOG_RECORDS } from "@/lib/catalog";

const SEARCH_NAV_ITEMS = [
  { href: "/api-search", label: "API 검색", icon: Search },
  {
    href: "/api-search?type=category",
    label: "카테고리",
    icon: LayoutGrid,
  },
  {
    href: "/api-search?type=recommended",
    label: "추천 API",
    icon: Sparkles,
  },
];

const SEARCH_SECTIONS = {
  search: {
    title: "APIZOA API 검색",
    description: "이름이나 키워드로 필요한 API를 빠르게 찾아보세요.",
  },
  category: {
    title: "APIZOA 카테고리",
    description: "관심 있는 분야별로 제공 중인 API를 살펴보세요.",
  },
  recommended: {
    title: "APIZOA 추천 API",
    description: "활용하기 좋은 API와 새롭게 추가된 서비스를 확인해 보세요.",
  },
};

type PageSearchProps = {
  currentType: "search" | "category" | "recommended";
};

export default function PageSearch({ currentType }: PageSearchProps) {
  const currentHref =
    currentType === "search" ? "/api-search" : `/api-search?type=${currentType}`;
  const section = SEARCH_SECTIONS[currentType];

  return (
    <>
      <PageTitle
        badge="API 검색"
        title="필요한 API를 찾아보세요."
        description="다양한 분야의 API를 살펴보고 필요한 서비스를 찾아보세요."
      />
      <PageNav
        ariaLabel="API 검색 메뉴"
        currentHref={currentHref}
        items={SEARCH_NAV_ITEMS}
      />
      <PageSectionTitle
        eyebrow="API 탐색"
        title={section.title}
        description={section.description}
      />
      <PageSearchContent currentType={currentType} items={CATALOG_RECORDS} />
    </>
  );
}
