"use client";

import { ArrowRight, Check, Heart } from "lucide-react";
import { useState, type ReactNode } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { API_ICON_COMPONENTS, type CatalogRecord } from "@/lib/catalog";

export default function PageCard({
  item,
  defaultSummaryOpen = false,
}: {
  item: CatalogRecord;
  defaultSummaryOpen?: boolean;
}) {
  const [isSummaryOpen, setIsSummaryOpen] = useState(defaultSummaryOpen);
  const Icon = API_ICON_COMPONENTS[item.icon] ?? API_ICON_COMPONENTS.Database;

  return (
    <article className="rounded-2xl border bg-background p-6">
      <div className="flex items-start gap-4">
        <span className="flex size-14 shrink-0 items-center justify-center rounded-xl border text-emerald-600">
          <Icon aria-hidden="true" className="size-7" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-cafe24 text-2xl font-bold">
              {item.name || "API 이름"}
            </h3>
            {item.recommended && (
              <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-bold text-emerald-700">
                추천
              </span>
            )}
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            {item.provider || "제공자"} · {item.category || "카테고리"}
          </p>
        </div>
        <Heart aria-hidden="true" className="size-5 text-muted-foreground" />
      </div>

      <p className="mt-8 min-h-14 text-sm sm:text-[15px] leading-6 text-muted-foreground">
        {item.description || "API 설명이 표시됩니다."}
      </p>

      <div className="mt-7 flex flex-wrap gap-2">
        {item.tags?.map((tag, index) => (
          <span
            key={`${tag}-${index}`}
            className="rounded-md border text-emerald-500 border-emerald-500 px-3 py-1 text-xs"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-7 grid grid-cols-3 border-y py-5 text-center">
        <CardStat value={`${item.endpoints ?? 0}개`} label="엔드포인트" />
        <CardStat value={item.auth || "-"} label="인증 방식" bordered />
        <CardStat value={item.responseFormat || "-"} label="응답 형식" />
      </div>

      {isSummaryOpen && <ApiSummary items={item.summary} />}

      <div className="mt-6 grid grid-cols-2 gap-3">
        <Button
          type="button"
          size="lg"
          variant="outline"
          aria-expanded={isSummaryOpen}
          onClick={() => setIsSummaryOpen((isOpen) => !isOpen)}
        >
          {isSummaryOpen ? "요약 닫기" : "요약 보기"}
        </Button>
        {item.available ? (
          <Link
            href={`/apis/${item.slug}`}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-md bg-emerald-500 px-5 text-sm font-medium text-white hover:bg-emerald-600"
          >
            사용하기 <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        ) : (
          <Button size="lg" disabled>
            준비 중
          </Button>
        )}
      </div>
    </article>
  );
}

function ApiSummary({ items }: { items: string[] }) {
  return (
    <div className="mt-6 space-y-1 rounded-xl bg-gray-100 p-4 text-sm">
      {items.map((summary, index) => (
        <SummaryRow key={`${summary}-${index}`}>{summary}</SummaryRow>
      ))}
    </div>
  );
}

function SummaryRow({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-start gap-2 leading-6">
      <Check
        aria-hidden="true"
        className="mt-1 size-4 shrink-0 text-emerald-600"
      />
      <span className="text-muted-foreground">{children}</span>
    </p>
  );
}

function CardStat({
  value,
  label,
  bordered = false,
}: {
  value: string;
  label: string;
  bordered?: boolean;
}) {
  return (
    <div className={bordered ? "border-x px-2" : "px-2"}>
      <p className="font-bold">{value}</p>
      <p className="mt-1 text-xs text-muted-foreground">{label}</p>
    </div>
  );
}
