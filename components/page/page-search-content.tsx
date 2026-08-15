"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import { useState } from "react";
import type { CatalogRecord } from "@/lib/catalog";

import PageCard from "@/components/page/page-card";

type PageSearchContentProps = {
  currentType: "search" | "category" | "recommended";
  items: CatalogRecord[];
};

export default function PageSearchContent({
  currentType,
  items,
}: PageSearchContentProps) {
  const [inputValue, setInputValue] = useState("");
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();
  const visibleItems = items.filter((item) => {
    if (!normalizedQuery) return true;

    return [
      item.name,
      item.provider,
      item.category,
      item.description,
      ...(item.tags ?? []),
    ].some((value) => value.toLowerCase().includes(normalizedQuery));
  });

  if (currentType !== "search") {
    const label = currentType === "category" ? "카테고리" : "추천 API";

    return (
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 sm:pb-24 lg:px-8">
        <div className="rounded-xl border bg-muted/20 px-6 py-20 text-center">
          <h3 className="font-cafe24 text-2xl font-bold">
            {label} 페이지를 준비하고 있습니다.
          </h3>
          <p className="mt-4 text-sm text-muted-foreground">
            더 편리하게 API를 탐색할 수 있도록 준비한 후 공개하겠습니다.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 sm:pb-24 lg:px-8">
      <form
        role="search"
        className="mb-5 flex w-full gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          setQuery(inputValue);
        }}
      >
        <div className="relative min-w-0 flex-1">
          <Input
            type="search"
            value={inputValue}
            onChange={(event) => setInputValue(event.target.value)}
            placeholder="API 이름이나 키워드를 입력해 주세요."
            aria-label="API 검색어"
            className="h-12 pr-24 pl-4"
          />
          <span className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-xs whitespace-nowrap text-muted-foreground">
            전체 {items.length}개
          </span>
        </div>
        <Button
          type="submit"
          size="icon-lg"
          aria-label="API 검색"
          className="h-12 w-12 shrink-0 bg-emerald-500 text-white hover:bg-emerald-600"
        >
          <Search aria-hidden="true" className="size-5" />
        </Button>
      </form>

      {visibleItems.length > 0 ? (
        <div className="grid gap-5 lg:grid-cols-2">
          {visibleItems.map((item) => (
            <PageCard key={item.slug} item={item} />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border bg-muted/20 px-6 py-20 text-center">
          <h3 className="font-cafe24 text-2xl font-bold">
            표시할 API가 없습니다.
          </h3>
          <p className="mt-4 text-sm text-muted-foreground">
            다른 검색어나 카테고리를 확인해 주세요.
          </p>
        </div>
      )}
    </section>
  );
}
