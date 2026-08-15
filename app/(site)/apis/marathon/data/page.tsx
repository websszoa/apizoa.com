"use client";

import { useMemo, useState } from "react";
import { CalendarDays, MapPin, Search, Users } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { MARATHONS } from "@/lib/marathon";

const items = MARATHONS;

export default function MarathonApiDataPage() {
  const [draftQuery, setDraftQuery] = useState("");
  const [query, setQuery] = useState("");

  const filteredItems = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return items;

    return items.filter((item) =>
      [item.name, item.location.region, item.location.venue, item.description]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery),
    );
  }, [query]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div>
        <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
          API 데이터
        </p>
        <h2 className="mt-2 font-cafe24 text-3xl font-bold sm:text-4xl">
          마라톤 대회 목록
        </h2>
        <p className="mt-3 font-anyvid text-sm text-muted-foreground sm:text-[15px]">
          로컬 데이터 폴더에서 불러온 {items.length}건의 데이터입니다.
        </p>
      </div>

      <div className="mt-8 flex items-end gap-3">
        <form
          className="flex w-1/3 gap-2"
          onSubmit={(event) => {
            event.preventDefault();
            setQuery(draftQuery);
          }}
        >
          <div className="relative min-w-0 flex-1">
            <Search
              aria-hidden="true"
              className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              type="search"
              value={draftQuery}
              onChange={(event) => setDraftQuery(event.target.value)}
              placeholder="대회명, 지역, 장소 검색"
              aria-label="마라톤 데이터 검색"
              className="h-11 pl-9"
            />
          </div>
          <Button
            type="submit"
            size="icon"
            aria-label="마라톤 데이터 검색"
            className="size-11 rounded-md bg-emerald-500 text-white hover:bg-emerald-400"
          >
            <Search aria-hidden="true" />
          </Button>
        </form>
        <p
          className="shrink-0 text-sm mb-1 text-muted-foreground"
          aria-live="polite"
        >
          검색 결과 {filteredItems.length}건
        </p>
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        {filteredItems.map((marathon) => (
          <Card key={marathon.slug} className="gap-0 p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <Badge variant="secondary">{marathon.info.type}</Badge>
                <h3 className="mt-3 font-cafe24 text-xl font-bold">
                  {marathon.name}
                </h3>
              </div>
              <Badge
                variant="outline"
                title={`대회일 ${marathon.event.startDate}`}
                className="font-cafe24 pb-1"
              >
                {getDday(marathon.event.startDate)}
              </Badge>
            </div>
            <p className="mt-3 line-clamp-2 text-sm leading-6 text-muted-foreground">
              {marathon.description}
            </p>
            <div className="mt-5 grid gap-2 border-t pt-4 text-xs text-muted-foreground sm:grid-cols-3">
              <span className="flex items-center gap-1.5">
                <MapPin
                  aria-hidden="true"
                  className="size-3.5 text-emerald-500"
                />
                {marathon.location.region}
              </span>
              <span className="flex items-center gap-1.5">
                <CalendarDays
                  aria-hidden="true"
                  className="size-3.5 text-emerald-500"
                />
                {marathon.event.startDate}
              </span>
              <span className="flex items-center gap-1.5">
                <Users
                  aria-hidden="true"
                  className="size-3.5 text-emerald-500"
                />
                {marathon.info.scale?.toLocaleString() ?? "규모 미정"}
              </span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function getDday(eventDate: string) {
  const [year, month, day] = eventDate.split("-").map(Number);
  const koreaNow = new Date(Date.now() + 9 * 60 * 60 * 1000);
  const today = Date.UTC(
    koreaNow.getUTCFullYear(),
    koreaNow.getUTCMonth(),
    koreaNow.getUTCDate(),
  );
  const event = Date.UTC(year, month - 1, day);
  const difference = Math.round((event - today) / (24 * 60 * 60 * 1000));

  if (difference === 0) return "D-Day";
  return difference > 0 ? `D-${difference}` : `D+${Math.abs(difference)}`;
}
