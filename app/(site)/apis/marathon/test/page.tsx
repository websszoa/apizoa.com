"use client";

import { useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  CheckCircle2,
  CircleCheck,
  Code2,
  Copy,
  Filter,
  LoaderCircle,
  Play,
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { MARATHON_API_URL, type MarathonApiResponse } from "@/lib/marathon";

const guides = [
  {
    icon: Filter,
    title: "조건 선택",
    description: "연도, 월과 지역을 조합해 필요한 대회만 조회합니다.",
  },
  {
    icon: Code2,
    title: "JSON 확인",
    description: "실제 API 응답 구조와 데이터를 브라우저에서 확인합니다.",
  },
  {
    icon: CircleCheck,
    title: "바로 실행",
    description: "별도의 API 키 없이 현재 데이터를 테스트할 수 있습니다.",
  },
] as const;

const years = ["all", "2026", "2027"];
const months = [
  "all",
  ...Array.from({ length: 12 }, (_, index) => String(index + 1)),
];
const regions = [
  "all",
  "서울",
  "경기",
  "인천",
  "강원",
  "충북",
  "충남",
  "세종",
  "대전",
  "전북",
  "전남",
  "광주",
  "경북",
  "경남",
  "대구",
  "울산",
  "부산",
  "제주",
];

export default function MarathonApiTestPage() {
  const [year, setYear] = useState("all");
  const [month, setMonth] = useState("all");
  const [region, setRegion] = useState("all");
  const [result, setResult] = useState<MarathonApiResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [elapsed, setElapsed] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const requestUrl = useMemo(() => {
    const url = new URL(MARATHON_API_URL);
    if (year !== "all") url.searchParams.set("year", year);
    if (month !== "all") url.searchParams.set("month", month);
    if (region !== "all") url.searchParams.set("region", region);
    return url.toString();
  }, [month, region, year]);

  const responseJson = useMemo(
    () =>
      result
        ? JSON.stringify({ ...result, data: result.data.slice(0, 3) }, null, 2)
        : null,
    [result],
  );

  async function copyResponse() {
    if (!responseJson) return;

    await navigator.clipboard.writeText(responseJson);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  async function runTest() {
    const startedAt = performance.now();
    setLoading(true);
    setError(null);
    setCopied(false);

    try {
      const upstreamUrl = new URL(requestUrl);
      const proxyUrl = `/api/marathon-test?${upstreamUrl.searchParams.toString()}`;
      const response = await fetch(proxyUrl);
      if (!response.ok) throw new Error(`요청 실패 (${response.status})`);

      setResult((await response.json()) as MarathonApiResponse);
      setElapsed(Math.round(performance.now() - startedAt));
    } catch (requestError) {
      setResult(null);
      setError(
        requestError instanceof Error
          ? requestError.message
          : "API 요청 중 오류가 발생했습니다.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
          API 테스트
        </p>
        <h2 className="mt-2 font-cafe24 text-3xl font-bold sm:text-4xl">
          실제 응답을 확인하세요
        </h2>
        <p className="mt-4 font-anyvid text-sm leading-7 text-muted-foreground sm:text-[15px]">
          연도, 월과 지역 조건을 선택해 마라톤 API를 실행하고 실제 JSON 응답을
          확인할 수 있습니다.
        </p>
      </div>

      <div className="mt-8 grid overflow-hidden rounded-xl border sm:grid-cols-3">
        {guides.map(({ icon: Icon, title, description }) => (
          <div
            key={title}
            className="border-b p-5 last:border-b-0 sm:border-r sm:border-b-0 sm:last:border-r-0"
          >
            <Icon
              aria-hidden="true"
              className="size-5 text-emerald-600 dark:text-emerald-400"
            />
            <h3 className="font-cafe24 mt-4 text-xl font-bold">{title}</h3>
            <p className="mt-2 text-xs leading-5 text-muted-foreground">
              {description}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <Card className="gap-0 p-5 sm:p-6">
          <div className="flex items-center gap-2">
            <Badge className="border-0 bg-emerald-500/12 font-mono text-emerald-700 dark:text-emerald-400">
              GET
            </Badge>
            <code className="min-w-0 break-all text-xs leading-5">
              {requestUrl}
            </code>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <TestSelect
              id="test-year"
              label="연도"
              value={year}
              onValueChange={setYear}
              items={years.map((value) => ({
                value,
                label: value === "all" ? "전체 연도" : `${value}년`,
              }))}
            />
            <TestSelect
              id="test-month"
              label="월"
              value={month}
              onValueChange={setMonth}
              items={months.map((value) => ({
                value,
                label: value === "all" ? "전체 월" : `${value}월`,
              }))}
            />
            <TestSelect
              id="test-region"
              label="지역"
              value={region}
              onValueChange={setRegion}
              items={regions.map((value) => ({
                value,
                label: value === "all" ? "전체 지역" : value,
              }))}
            />
          </div>

          <Button
            type="button"
            size="lg"
            onClick={runTest}
            disabled={loading}
            className="mt-5 w-full bg-emerald-500 text-white hover:bg-emerald-400"
          >
            {loading ? (
              <LoaderCircle aria-hidden="true" className="animate-spin" />
            ) : (
              <Play aria-hidden="true" />
            )}
            {loading ? "요청 중" : "요청 보내기"}
          </Button>
          {result && (
            <div className="mt-5 flex flex-wrap gap-2 text-xs">
              <Badge variant="outline" className="gap-1 text-emerald-700">
                <CheckCircle2 aria-hidden="true" className="size-3" />
                200 OK
              </Badge>
              <Badge variant="outline">{result.count}건</Badge>
              {elapsed !== null && <Badge variant="outline">{elapsed}ms</Badge>}
            </div>
          )}
          {error && <p className="mt-4 text-sm text-destructive">{error}</p>}
        </Card>

        <div className="overflow-hidden rounded-xl border bg-[#111811] text-zinc-300">
          <div className="flex h-11 items-center border-b border-white/10 px-4 text-xs">
            Response · JSON
            {responseJson && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={copyResponse}
                className="ml-auto h-8 text-zinc-400 hover:bg-white/10 hover:text-white"
              >
                {copied ? (
                  <CheckCircle2 aria-hidden="true" />
                ) : (
                  <Copy aria-hidden="true" />
                )}
                {copied ? "복사 완료" : "JSON 복사"}
              </Button>
            )}
          </div>
          <pre className="h-[600px] min-h-80 overflow-auto p-5 text-xs leading-6">
            <code>
              {responseJson ??
                "요청을 보내면 실제 응답의 첫 3개 항목이 표시됩니다."}
            </code>
          </pre>
        </div>
      </div>
    </div>
  );
}

function TestSelect({
  id,
  label,
  value,
  onValueChange,
  items,
}: {
  id: string;
  label: string;
  value: string;
  onValueChange: (value: string) => void;
  items: { value: string; label: string }[];
}) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-bold">
        {label}
      </label>
      <Select
        value={value}
        onValueChange={(nextValue) => onValueChange(nextValue ?? "all")}
      >
        <SelectTrigger id={id} className="mt-2 w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {items.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
