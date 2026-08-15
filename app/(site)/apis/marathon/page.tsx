import type { Metadata } from "next";

import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getMarathons } from "@/lib/marathon";
import {
  Building2,
  CalendarDays,
  Check,
  ChevronDown,
  CircleDollarSign,
  Database,
  Gift,
  KeyRound,
  MapPinned,
  Route,
} from "lucide-react";

export const metadata: Metadata = {
  title: "마라톤 API",
  description:
    "국내 마라톤 대회 일정, 코스, 접수 상태와 장소 정보를 제공하는 API입니다.",
  alternates: { canonical: "/apis/marathon" },
};
const frequentlyAskedQuestions = [
  {
    question: "API를 사용하려면 인증 키가 필요한가요?",
    answer:
      "아니요. 마라톤 API는 별도의 인증 키 없이 GET 요청으로 바로 사용할 수 있습니다.",
  },
  {
    question: "어떤 조건으로 데이터를 조회할 수 있나요?",
    answer:
      "연도, 월, 지역 조건을 단독 또는 함께 사용해 필요한 마라톤 대회만 조회할 수 있습니다.",
  },
  {
    question: "데이터는 얼마나 자주 업데이트되나요?",
    answer:
      "신규 대회 일정과 접수 정보가 확인될 때마다 반영하며, 변경된 장소나 참가 비용도 함께 갱신합니다.",
  },
  {
    question: "상업용 서비스에서도 사용할 수 있나요?",
    answer:
      "현재 제공 범위에서는 사용할 수 있습니다. 다만 대량 요청이나 별도 데이터 제공이 필요한 경우 운영자에게 문의해주세요.",
  },
  {
    question: "API 요청 횟수에는 제한이 있나요?",
    answer:
      "네. 이용 중인 요금제에 따라 월 요청 한도가 다릅니다. Free는 월 1,000회, Pro는 월 100,000회, Business는 월 1,000,000회 요청을 제공합니다.",
  },
  {
    question: "누락되거나 잘못된 대회 정보는 어떻게 제보하나요?",
    answer:
      "대회명과 수정이 필요한 내용을 정리해 문의해주세요. 공식 사이트와 주최 기관 정보를 확인한 뒤 데이터에 반영합니다.",
  },
] as const;

const availableData = [
  {
    icon: CalendarDays,
    title: "대회 일정",
    description: "개최일과 시작·종료 시간",
    fields: ["개최일", "시작 시간", "종료 시간"],
  },
  {
    icon: Database,
    title: "접수 정보",
    description: "접수 기간과 현재 상태",
    fields: ["접수 기간", "접수 상태", "참가비"],
  },
  {
    icon: MapPinned,
    title: "장소와 좌표",
    description: "지역, 행사장, 주소와 위경도",
    fields: ["지역", "상세 주소", "위도·경도"],
  },
  {
    icon: CircleDollarSign,
    title: "참가 비용",
    description: "종목별 거리와 참가비",
    fields: ["대회 유형", "참가 규모", "종목별 비용"],
  },
  {
    icon: Building2,
    title: "주최 정보",
    description: "주최·주관사와 연락처",
    fields: ["주최", "주관", "전화·이메일"],
  },
  {
    icon: Gift,
    title: "부가 정보",
    description: "기념품, 프로그램과 안내 사항",
    fields: ["기념품", "프로그램", "공식 사이트"],
  },
] as const;

export default async function PageMarathonOverview() {
  let response = null;

  try {
    response = await getMarathons();
  } catch {
    response = null;
  }

  if (!response) return <MarathonLoadError />;

  const regions = new Set(response.data.map((item) => item.location.region));
  const sample = response.data[0];

  return (
    <div>
      <section
        className="border-b py-12 lg:py-16"
        aria-labelledby="marathon-overview-title"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
            API 개요
          </p>
          <h2
            id="marathon-overview-title"
            className="mt-2 font-cafe24 text-3xl font-bold sm:text-4xl"
          >
            전국 마라톤 정보를 한 번에
          </h2>
          <p className="mt-4 max-w-3xl font-anyvid text-sm leading-7 text-muted-foreground sm:text-[15px]">
            대회 일정과 접수 기간, 참가 비용, 개최 장소, 주최 기관 정보를 하나의
            JSON 응답으로 제공합니다.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard
              icon={Database}
              value={`${response.count}건`}
              label="전체 데이터"
            />
            <StatCard
              icon={MapPinned}
              value={`${regions.size}개`}
              label="등록 지역"
            />
            <StatCard icon={CalendarDays} value="2026·2027" label="제공 연도" />
            <StatCard icon={Route} value="2개" label="API 엔드포인트" />
          </div>
        </div>
      </section>

      <section
        className="border-b py-12 lg:py-16"
        aria-labelledby="recent-marathon-title"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
            API 데이터
          </p>
          <h2
            id="recent-marathon-title"
            className="mt-2 font-cafe24 text-3xl font-bold sm:text-4xl"
          >
            데이터 미리보기
          </h2>
          <p className="mt-4 max-w-3xl font-anyvid text-sm leading-7 text-muted-foreground sm:text-[15px]">
            실제 API에서 불러온 마라톤 데이터입니다.
          </p>
          <div className="mt-8 grid items-stretch gap-6 lg:grid-cols-2">
            {sample && (
              <Card className="h-full gap-0 p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <Badge variant="secondary">{sample.location.region}</Badge>
                  <span className="text-xs text-muted-foreground">
                    {sample.event.startDate}
                  </span>
                </div>
                <h3 className="mt-5 font-cafe24 text-xl font-bold">
                  {sample.name}
                </h3>
                <p className="mt-3 font-anyvid text-sm leading-6 text-muted-foreground sm:text-[15px]">
                  {sample.description}
                </p>

                <dl className="mt-6 grid gap-x-5 gap-y-4 border-t pt-5 text-sm sm:grid-cols-2">
                  <div className="min-w-0">
                    <dt className="text-xs text-muted-foreground">대회 일정</dt>
                    <dd className="mt-1 break-words font-semibold">
                      {sample.event.startDate}
                      {sample.event.endDate !== sample.event.startDate &&
                        ` ~ ${sample.event.endDate}`}
                    </dd>
                  </div>
                  <div className="min-w-0">
                    <dt className="text-xs text-muted-foreground">시작 시간</dt>
                    <dd className="mt-1 break-words font-semibold">
                      {sample.event.startTime ?? "미정"}
                    </dd>
                  </div>
                  <div className="min-w-0">
                    <dt className="text-xs text-muted-foreground">개최 장소</dt>
                    <dd className="mt-1 break-words font-semibold">
                      {sample.location.venue ?? "장소 미정"}
                    </dd>
                  </div>
                  {[
                    ["상세 주소", sample.location.address ?? "미정"],
                    ["대회 유형", sample.info.type],
                    [
                      "참가 규모",
                      sample.info.scale
                        ? `${sample.info.scale.toLocaleString()}명`
                        : "미정",
                    ],
                    [
                      "접수 기간",
                      sample.registration.startDate &&
                      sample.registration.endDate
                        ? `${sample.registration.startDate} ~ ${sample.registration.endDate}`
                        : "미정",
                    ],
                    [
                      "참가 비용",
                      Object.entries(sample.registration.price).length > 0
                        ? Object.entries(sample.registration.price)
                            .map(([course, price]) => `${course} ${price}`)
                            .join(" · ")
                        : "미정",
                    ],
                    ["주최 기관", sample.hosts.organizer ?? "미정"],
                    ["주관 기관", sample.hosts.manager ?? "미정"],
                    [
                      "연락처",
                      sample.hosts.phone ?? sample.hosts.email ?? "미정",
                    ],
                    [
                      "좌표",
                      sample.location.latitude && sample.location.longitude
                        ? `${sample.location.latitude}, ${sample.location.longitude}`
                        : "미정",
                    ],
                    ["기념품", sample.info.souvenir ?? "미정"],
                    ["프로그램", sample.info.program ?? "미정"],
                  ].map(([label, value]) => (
                    <div key={label} className="min-w-0">
                      <dt className="text-xs text-muted-foreground">{label}</dt>
                      <dd className="mt-1 break-words font-semibold">
                        {value}
                      </dd>
                    </div>
                  ))}
                </dl>

                {sample.info.site && (
                  <Link
                    href={sample.info.site}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-flex text-sm font-bold text-emerald-600 hover:underline dark:text-emerald-400"
                  >
                    공식 사이트 확인하기
                  </Link>
                )}
              </Card>
            )}

            <div className="flex h-full flex-col overflow-hidden rounded-xl border bg-muted/15">
              <div className="border-b p-5 sm:p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                      RESPONSE FIELDS
                    </p>
                    <h3 className="mt-2 font-cafe24 text-xl font-bold">
                      제공 데이터
                    </h3>
                  </div>
                  <Badge variant="outline">6개 범주</Badge>
                </div>
                <p className="mt-3 font-anyvid text-sm leading-6 text-muted-foreground sm:text-[15px]">
                  하나의 API 응답으로 대회 탐색부터 참가 준비에 필요한 정보를
                  확인할 수 있습니다.
                </p>
              </div>

              <div className="flex flex-1 flex-col divide-y bg-background/70">
                {availableData.map(
                  ({ icon: Icon, title, description, fields }) => (
                    <div
                      key={title}
                      className="flex flex-1 items-start gap-4 px-5 py-4 sm:px-6"
                    >
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                        <Icon aria-hidden="true" className="size-[18px]" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                          <p className="text-sm font-bold">{title}</p>
                          <p className="text-xs text-muted-foreground">
                            {description}
                          </p>
                        </div>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {fields.map((field) => (
                            <span
                              key={field}
                              className="rounded-md bg-muted px-2 py-1 text-[11px] text-muted-foreground"
                            >
                              {field}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ),
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="border-b py-12 lg:py-16"
        aria-labelledby="marathon-faq-title"
      >
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.75fr_1.25fr] lg:gap-14 lg:px-8">
          <div>
            <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
              FAQ
            </p>
            <h2
              id="marathon-faq-title"
              className="mt-2 font-cafe24 text-3xl font-bold sm:text-4xl"
            >
              자주 묻는 질문
            </h2>
            <p className="mt-4 max-w-3xl font-anyvid text-sm leading-7 text-muted-foreground sm:text-[15px]">
              마라톤 API 사용 전에 많이 궁금해하는 내용을 확인해보세요.
            </p>
          </div>

          <div className="overflow-hidden rounded-xl border">
            {frequentlyAskedQuestions.map(({ question, answer }, index) => (
              <details
                key={question}
                className="group border-b last:border-b-0"
                open={index === 0}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 font-anyvid marker:content-none sm:px-6">
                  {question}
                  <ChevronDown
                    aria-hidden="true"
                    className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
                  />
                </summary>
                <p className="px-5 pb-5 font-anyvid text-sm leading-7 text-muted-foreground sm:px-6 sm:text-[15px]">
                  {answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section
        className="py-12 lg:py-16"
        aria-labelledby="marathon-pricing-title"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
            가격 안내
          </p>
          <h2
            id="marathon-pricing-title"
            className="mt-2 font-cafe24 text-3xl font-bold sm:text-4xl"
          >
            필요한 범위에 맞게 사용하세요
          </h2>
          <p className="mt-4 max-w-3xl font-anyvid text-sm leading-7 text-muted-foreground sm:text-[15px]">
            기본 API는 무료로 시작하고, 대량 호출이나 별도 데이터 제공이 필요한
            경우 상담을 통해 이용 범위를 조정할 수 있습니다.
          </p>

          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {[
              {
                name: "Free",
                description: "개인 프로젝트와 API 테스트",
                price: "₩0",
                features: [
                  "월 1,000회 요청",
                  "대회 기본 정보",
                  "API 문서",
                  "커뮤니티 지원",
                ],
                popular: false,
              },
              {
                name: "Pro",
                description: "서비스를 운영하는 개발팀",
                price: "₩19,000",
                features: [
                  "월 100,000회 요청",
                  "전체 대회 데이터",
                  "변경 알림",
                  "이메일 지원",
                ],
                popular: true,
              },
              {
                name: "Business",
                description: "대규모 트래픽과 상용 서비스",
                price: "₩79,000",
                features: [
                  "월 1,000,000회 요청",
                  "전체 데이터 및 변경 알림",
                  "높은 요청 한도",
                  "우선 기술 지원",
                ],
                popular: false,
              },
            ].map((plan) => (
              <Card
                key={plan.name}
                className={
                  plan.popular
                    ? "relative min-h-[420px] gap-0 border-2 border-emerald-500 p-6 sm:p-8"
                    : "relative min-h-[420px] gap-0 p-6 sm:p-8"
                }
              >
                {plan.popular && (
                  <Badge className="absolute top-6 right-6 border-0 bg-emerald-500/12 text-emerald-700 dark:text-emerald-400">
                    가장 인기
                  </Badge>
                )}
                <h3 className="font-cafe24 text-3xl font-bold">{plan.name}</h3>
                <p className="mt-2 font-anyvid text-sm text-muted-foreground sm:text-[15px]">
                  {plan.description}
                </p>
                <p className="mt-8 flex items-end gap-1">
                  <span className="text-4xl font-cafe24 font-black tracking-tight">
                    {plan.price}
                  </span>
                  <span className="text-sm text-muted-foreground">/ 월</span>
                </p>
                <ul className="mt-8 space-y-3 text-sm">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3">
                      <Check
                        aria-hidden="true"
                        className="size-4 shrink-0 text-emerald-500"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  nativeButton={false}
                  size="lg"
                  variant={plan.popular ? "default" : "outline"}
                  className={
                    plan.popular
                      ? "mt-auto w-full bg-emerald-500 text-white hover:bg-emerald-400"
                      : "mt-auto w-full"
                  }
                  render={<Link href="/api-register" />}
                >
                  <KeyRound aria-hidden="true" />
                  API 키 발급하기
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function StatCard({
  icon: Icon,
  value,
  label,
}: {
  icon: typeof Database;
  value: string;
  label: string;
}) {
  return (
    <Card className="gap-0 p-5">
      <Icon aria-hidden="true" className="size-5 text-emerald-500" />
      <p className="mt-4 text-2xl font-bold">{value}</p>
      <p className="mt-1 text-xs text-muted-foreground">{label}</p>
    </Card>
  );
}

function MarathonLoadError() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <Card className="border-dashed p-10 text-center">
        <p className="font-cafe24 text-xl font-bold">
          데이터를 불러오지 못했습니다
        </p>
        <p className="text-sm text-muted-foreground">
          잠시 후 다시 시도해주세요.
        </p>
      </Card>
    </div>
  );
}
