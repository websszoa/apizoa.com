import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { CircleAlert, ExternalLink, Link2 } from "lucide-react";

import PageMarathonDocsNav from "@/components/page/page-marathon-docs-nav";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "마라톤 API 문서",
  description: "마라톤 API의 엔드포인트와 응답 필드를 확인하세요.",
  alternates: { canonical: "/apis/marathon/docs" },
};

const queryParameters = [
  ["year", "number", "선택", "개최 연도. 예: 2026, 2027"],
  ["month", "number", "선택", "개최 월. 1부터 12까지 입력"],
  ["region", "string", "선택", "지역명 일부 또는 전체. 예: 서울, 경기"],
  ["distance", "string", "선택", "종목명. 예: FULL, HALF, 10KM"],
  ["query", "string", "선택", "대회명, 설명, 장소와 유형을 통합 검색"],
] as const;

const marathonFields = [
  ["id", "string", "대회를 식별하는 고유 ID"],
  ["slug", "string", "URL과 상세 조회에 사용하는 식별자"],
  ["name", "string", "대회명"],
  ["description", "string", "대회 소개"],
  ["info", "MarathonInfo", "행사 유형, 규모, 공식 사이트와 부가 정보"],
  ["event", "EventSchedule", "대회 시작·종료 날짜와 시간"],
  ["registration", "Registration", "접수 기간과 종목별 참가비"],
  ["location", "Location", "지역, 장소, 주소와 좌표"],
  ["hosts", "Hosts", "주최·주관 기관과 연락처"],
] as const;

const schemas = [
  {
    id: "marathon-info",
    name: "MarathonInfo",
    description: "대회의 기본 운영 정보",
    fields: [
      ["type", "string", "대회 유형"],
      ["scale", "number | null", "예상 또는 모집 인원"],
      ["site", "string | null", "공식 사이트 URL"],
      ["park", "string | null", "주차 안내"],
      ["souvenir", "string | null", "기념품 안내"],
      ["program", "string | null", "프로그램 안내"],
      ["memo", "string | null", "추가 안내 사항"],
    ],
  },
  {
    id: "event-schedule",
    name: "EventSchedule",
    description: "대회 개최 일정",
    fields: [
      ["startDate", "string", "시작일, YYYY-MM-DD"],
      ["endDate", "string", "종료일, YYYY-MM-DD"],
      ["startTime", "string | null", "시작 시간, HH:mm"],
      ["endTime", "string | null", "종료 시간, HH:mm"],
    ],
  },
  {
    id: "registration",
    name: "Registration",
    description: "접수 일정과 참가비",
    fields: [
      ["startDate", "string | null", "접수 시작일"],
      ["endDate", "string | null", "접수 종료일"],
      ["startTime", "string | null", "접수 시작 시간"],
      ["endTime", "string | null", "접수 종료 시간"],
      ["price", "Record<string, number | string>", "종목별 참가비 객체"],
    ],
  },
  {
    id: "location",
    name: "Location",
    description: "대회 개최 장소",
    fields: [
      ["country", "string", "국가 코드. 국내 데이터는 KR"],
      ["region", "string", "시·도 단위 지역"],
      ["venue", "string | null", "행사장 또는 출발 장소"],
      ["address", "string | null", "도로명 또는 지번 주소"],
      ["latitude", "number | null", "위도"],
      ["longitude", "number | null", "경도"],
    ],
  },
  {
    id: "hosts",
    name: "Hosts",
    description: "주최 기관과 문의 정보",
    fields: [
      ["organizer", "string | null", "주최 기관"],
      ["manager", "string | null", "주관 기관"],
      ["sponsor", "string | null", "후원 기관"],
      ["phone", "string | null", "문의 전화"],
      ["email", "string | null", "문의 이메일"],
      ["instagram", "string | null", "인스타그램 계정"],
    ],
  },
] as const;

const listResponse = `{
  "success": true,
  "count": 1,
  "data": [
    {
      "id": "2027-seoul-marathon",
      "slug": "2027-seoul-marathon",
      "name": "2027 서울 마라톤",
      "event": {
        "startDate": "2027-03-21",
        "endDate": "2027-03-21",
        "startTime": "07:30",
        "endTime": null
      },
      "registration": {
        "startDate": "2026-06-01",
        "endDate": "2026-06-03",
        "price": { "10KM": 100000, "FULL": 150000 }
      },
      "location": {
        "country": "KR",
        "region": "서울",
        "venue": "광화문광장"
      }
    }
  ],
  "meta": {
    "requestedAt": "2026-07-30T00:00:00.000Z",
    "nextCursor": null
  }
}`;

export default function PageMarathonDocs() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="mb-10 max-w-3xl">
        <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
          API 문서
        </p>
        <h2 className="mt-2 font-cafe24 text-3xl font-bold sm:text-4xl">
          마라톤 API 사용 안내
        </h2>
        <p className="mt-4 font-anyvid text-sm leading-7 text-muted-foreground sm:text-[15px]">
          엔드포인트와 요청 파라미터, 응답 필드와 오류 형식을 순서대로
          확인해보세요.
        </p>
      </div>

      <div className="grid items-start gap-8 lg:grid-cols-[220px_minmax(0,1fr)]">
        <aside className="lg:sticky lg:top-[9.25rem] lg:max-h-[calc(100vh-10.75rem)] lg:overflow-y-auto">
          <PageMarathonDocsNav />
        </aside>

        <article className="min-w-0 space-y-16">
          <DocSection id="overview" title="시작하기">
            <p className="font-anyvid text-sm leading-7 text-muted-foreground sm:text-[15px]">
              별도의 인증 없이 GET 요청으로 테스트할 수 있습니다. 모든 응답은
              UTF-8 JSON 형식으로 제공됩니다.
            </p>
            <div className="mt-5 overflow-hidden rounded-xl border bg-card">
              <InfoLine label="Base URL" value="https://apizoa.com/api/v1" />
              <InfoLine label="Content-Type" value="application/json" last />
            </div>
          </DocSection>

          <DocSection id="list" title="마라톤 목록 조회">
            <Endpoint method="GET" path="/api/v1/marathons" />
            <p className="mt-5 font-anyvid text-sm leading-7 text-muted-foreground sm:text-[15px]">
              전체 대회 목록을 반환하며 쿼리 파라미터를 조합해 결과를 필터링할
              수 있습니다.
            </p>
            <h3 className="mt-8 font-bold">Query parameters</h3>
            <FieldTable
              headers={["이름", "타입", "필수", "설명"]}
              rows={queryParameters}
            />
            <h3 className="mt-8 font-bold">요청 예시</h3>
            <CodeBlock>
              GET /api/v1/marathons?year=2027&amp;month=3&amp;region=서울
            </CodeBlock>
          </DocSection>

          <DocSection id="detail" title="마라톤 상세 조회">
            <Endpoint method="GET" path="/api/v1/marathons/{id}" />
            <p className="mt-5 font-anyvid text-sm leading-7 text-muted-foreground sm:text-[15px]">
              대회의 <code>id</code> 또는 <code>slug</code>를 경로에 넣어 한
              건의 상세 데이터를 조회합니다.
            </p>
            <h3 className="mt-8 font-bold">요청 예시</h3>
            <CodeBlock>GET /api/v1/marathons/2027-seoul-marathon</CodeBlock>
          </DocSection>

          <DocSection id="response" title="응답 구조">
            <p className="font-anyvid text-sm leading-7 text-muted-foreground sm:text-[15px]">
              목록 응답은 성공 여부, 결과 개수, 데이터 배열과 요청 메타 정보를
              포함합니다.
            </p>
            <CodeBlock multiline>{listResponse}</CodeBlock>
          </DocSection>

          <DocSection id="schemas" title="데이터 타입">
            <SchemaHeading id="marathon" name="Marathon" />
            <p className="mt-3 font-anyvid text-sm leading-7 text-muted-foreground sm:text-[15px]">
              마라톤 한 건을 표현하는 최상위 객체입니다.
            </p>
            <FieldTable
              headers={["이름", "타입", "설명"]}
              rows={marathonFields}
            />

            {schemas.map((schema) => (
              <div
                key={schema.id}
                id={schema.id}
                className="scroll-mt-40 pt-12"
              >
                <SchemaHeading id={`${schema.id}-heading`} name={schema.name} />
                <p className="mt-3 font-anyvid text-sm leading-7 text-muted-foreground sm:text-[15px]">
                  {schema.description}
                </p>
                <FieldTable
                  headers={["이름", "타입", "설명"]}
                  rows={schema.fields}
                />
              </div>
            ))}
          </DocSection>

          <DocSection id="errors" title="오류 응답">
            <p className="font-anyvid text-sm leading-7 text-muted-foreground sm:text-[15px]">
              요청한 대회를 찾을 수 없으면 HTTP 404와 함께 오류 객체를
              반환합니다.
            </p>
            <CodeBlock multiline>{`{
  "success": false,
  "error": {
    "code": "MARATHON_NOT_FOUND",
    "message": "해당 마라톤 대회를 찾을 수 없습니다."
  }
}`}</CodeBlock>
            <div className="mt-6 flex gap-3 rounded-xl border border-amber-300/60 bg-amber-50 p-4 text-sm leading-6 text-amber-950 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-100">
              <CircleAlert
                aria-hidden="true"
                className="mt-0.5 size-5 shrink-0"
              />
              <p className="font-anyvid text-sm sm:text-[15px]">
                일정과 참가비는 변경될 수 있습니다. 참가 신청 전 각 대회의 공식
                사이트에서 최신 정보를 확인해 주세요.
              </p>
            </div>
          </DocSection>

          <div className="flex flex-col gap-4 rounded-xl border bg-muted/30 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-cafe24 text-xl font-bold">
                직접 확인해 보세요
              </h2>
              <p className="mt-2 font-anyvid text-sm text-muted-foreground sm:text-[15px]">
                API 테스트에서 조건을 선택하고 실제 응답을 확인할 수 있습니다.
              </p>
            </div>
            <Button
              nativeButton={false}
              variant="outline"
              render={<Link href="/apis/marathon/test" />}
            >
              API 테스트 열기
              <ExternalLink aria-hidden="true" />
            </Button>
          </div>
        </article>
      </div>
    </div>
  );
}

function DocSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-40" aria-labelledby={`${id}-title`}>
      <div className="flex items-center gap-2 border-b pb-4">
        <span aria-hidden="true" className="size-2 rounded-sm bg-foreground" />
        <h2 id={`${id}-title`} className="font-cafe24 text-2xl font-bold">
          {title}
        </h2>
        <a
          href={`#${id}`}
          aria-label={`${title} 바로가기`}
          className="text-emerald-600 transition-colors hover:text-emerald-500"
        >
          <Link2 aria-hidden="true" className="size-4" />
        </a>
      </div>
      <div className="pt-6">{children}</div>
    </section>
  );
}

function Endpoint({ method, path }: { method: string; path: string }) {
  return (
    <div className="flex items-center gap-3 overflow-x-auto rounded-lg border bg-card p-3">
      <span className="rounded bg-emerald-500/15 px-2.5 py-1 font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400">
        {method}
      </span>
      <code className="whitespace-nowrap text-sm">{path}</code>
    </div>
  );
}

function InfoLine({
  label,
  value,
  last = false,
}: {
  label: string;
  value: string;
  last?: boolean;
}) {
  return (
    <div className={cn("grid sm:grid-cols-[180px_1fr]", !last && "border-b")}>
      <div className="bg-muted/45 px-4 py-3 text-sm font-bold">{label}</div>
      <code className="overflow-x-auto px-4 py-3 text-sm">{value}</code>
    </div>
  );
}

function FieldTable({
  headers,
  rows,
}: {
  headers: readonly string[];
  rows: readonly (readonly string[])[];
}) {
  return (
    <div className="mt-4 overflow-x-auto rounded-xl border">
      <table className="w-full min-w-[640px] border-collapse text-left">
        <thead className="bg-muted/55">
          <tr>
            {headers.map((header) => (
              <th
                key={header}
                className="border-r px-4 py-3 text-sm font-bold last:border-r-0"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y">
          {rows.map((row) => (
            <tr key={row[0]} className="align-top">
              {row.map((cell, index) => (
                <td
                  key={`${row[0]}-${index}`}
                  className="border-r px-4 py-3.5 text-sm leading-6 last:border-r-0"
                >
                  {index < 2 ? (
                    <code
                      className={cn(
                        "rounded bg-muted px-1.5 py-0.5 text-xs",
                        index === 1 && "text-emerald-700 dark:text-emerald-400",
                      )}
                    >
                      {cell}
                    </code>
                  ) : (
                    <span className="text-muted-foreground">{cell}</span>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function SchemaHeading({ id, name }: { id: string; name: string }) {
  return (
    <div className="flex items-center gap-2">
      <h3 id={id} className="font-cafe24 text-xl font-bold">
        {name}
      </h3>
      <a
        href={`#${id}`}
        aria-label={`${name} 바로가기`}
        className="text-emerald-600"
      >
        <Link2 aria-hidden="true" className="size-4" />
      </a>
    </div>
  );
}

function CodeBlock({
  children,
  multiline = false,
}: {
  children: ReactNode;
  multiline?: boolean;
}) {
  return (
    <pre
      className={cn(
        "mt-4 overflow-x-auto rounded-xl bg-[#101510] p-4 font-mono text-xs leading-6 text-zinc-300",
        multiline && "max-h-[560px] overflow-auto",
      )}
    >
      <code>{children}</code>
    </pre>
  );
}
