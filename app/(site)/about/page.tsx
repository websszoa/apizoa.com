import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Braces,
  CheckCircle2,
  Database,
  FileSearch,
  FlaskConical,
  Search,
  Sparkles,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { APP_DESCRIPTION, APP_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "서비스 소개",
  description:
    "찾기 어려운 데이터 API를 한곳에서 탐색하고, 문서와 실제 응답까지 확인할 수 있는 APIZOA를 소개합니다.",
  alternates: { canonical: "/about" },
};

const values = [
  {
    icon: FileSearch,
    number: "01",
    title: "흩어진 정보를 찾고",
    description:
      "여러 기관과 서비스에 흩어진 API 정보를 한곳에 모아 필요한 데이터를 빠르게 발견할 수 있게 합니다.",
  },
  {
    icon: CheckCircle2,
    number: "02",
    title: "쓸 수 있게 정리하고",
    description:
      "제공 데이터, 사용 조건, 요청 방법을 개발자가 바로 이해할 수 있는 형태로 선별하고 정리합니다.",
  },
  {
    icon: Braces,
    number: "03",
    title: "연결까지 돕습니다",
    description:
      "문서와 요청 예제, 실제 응답 테스트를 통해 탐색에서 서비스 연동까지의 거리를 줄입니다.",
  },
];

const steps = [
  { icon: Search, title: "찾기", description: "키워드와 분야로 필요한 API를 검색합니다." },
  { icon: Database, title: "살펴보기", description: "데이터 구성과 이용 조건, 문서를 확인합니다." },
  { icon: FlaskConical, title: "사용하기", description: "응답을 테스트하고 내 서비스에 연결합니다." },
];

export default function AboutPage() {
  return (
    <div className="overflow-hidden">
      <section className="relative border-b bg-emerald-50/50 py-20 sm:py-28 lg:py-36">
        <div aria-hidden="true" className="absolute -right-24 -top-24 size-96 rounded-full bg-emerald-200/30 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-3 py-1.5 text-xs font-medium text-emerald-700 sm:text-sm">
              <Sparkles aria-hidden="true" className="size-4" /> About {APP_NAME}
            </span>
            <h1 className="mt-7 font-cafe24 text-4xl font-bold leading-tight tracking-tight break-keep sm:text-6xl lg:text-7xl">
              필요한 데이터와 개발자 사이의
              <span className="block text-emerald-600">가장 짧은 길</span>
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-7 text-muted-foreground break-keep sm:text-lg sm:leading-8">{APP_DESCRIPTION}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button size="lg" className="bg-emerald-600 text-white hover:bg-emerald-700" render={<Link href="/api-search" />}>
                API 찾아보기 <ArrowRight aria-hidden="true" />
              </Button>
              <Button size="lg" variant="outline" render={<Link href="/support?type=inquiry" />}>문의하기</Button>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b py-20 sm:py-28" aria-labelledby="about-value-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-emerald-600">WHY APIZOA</p>
            <h2 id="about-value-title" className="mt-3 font-cafe24 text-3xl font-bold tracking-tight break-keep sm:text-5xl">데이터는 찾는 데서 끝나지 않으니까</h2>
            <p className="mt-5 leading-7 text-muted-foreground break-keep">좋은 API를 발견하고 이해하고 실제로 연결하는 전 과정을 더 단순하게 만듭니다.</p>
          </div>
          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border bg-border lg:grid-cols-3">
            {values.map(({ icon: Icon, number, title, description }) => (
              <article key={number} className="bg-background p-7 sm:p-9">
                <div className="flex items-center justify-between">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600"><Icon aria-hidden="true" className="size-5" /></span>
                  <span className="font-cafe24 text-sm text-muted-foreground/60">{number}</span>
                </div>
                <h3 className="mt-8 font-cafe24 text-2xl font-semibold">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground break-keep sm:text-[15px]">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gray-950 py-20 text-white sm:py-28" aria-labelledby="about-flow-title">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:px-8">
          <div>
            <p className="text-sm font-medium text-emerald-400">HOW IT WORKS</p>
            <h2 id="about-flow-title" className="mt-3 font-cafe24 text-3xl font-bold tracking-tight break-keep sm:text-5xl">
              발견부터 연결까지,<span className="block text-emerald-400">세 단계면 충분합니다</span>
            </h2>
          </div>
          <ol className="space-y-4">
            {steps.map(({ icon: Icon, title, description }, index) => (
              <li key={title} className="flex gap-5 rounded-2xl border border-white/10 bg-white/5 p-5 sm:items-center sm:p-6">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-400"><Icon aria-hidden="true" className="size-5" /></span>
                <div className="sm:flex sm:flex-1 sm:items-center sm:justify-between sm:gap-6">
                  <h3 className="font-cafe24 text-xl font-semibold"><span className="mr-2 text-sm text-emerald-400">0{index + 1}</span>{title}</h3>
                  <p className="mt-1 text-sm leading-6 text-gray-400 break-keep sm:mt-0">{description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-20 text-center sm:py-28">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-emerald-600">START BUILDING</p>
          <h2 className="mt-3 font-cafe24 text-3xl font-bold tracking-tight break-keep sm:text-5xl">찾고 있던 API를 지금 만나보세요</h2>
          <p className="mx-auto mt-5 max-w-xl leading-7 text-muted-foreground break-keep">아이디어에 필요한 데이터를 찾는 일, {APP_NAME}가 더 쉽고 빠르게 만들어 드립니다.</p>
          <Button size="lg" className="mt-8 bg-emerald-600 text-white hover:bg-emerald-700" render={<Link href="/api-search" />}>
            API 검색 시작하기 <ArrowRight aria-hidden="true" />
          </Button>
        </div>
      </section>
    </div>
  );
}
