import {
  ChevronRight,
  FileText,
  FlaskConical,
  GitCompareArrows,
  Search,
  Star,
  type LucideIcon,
} from "lucide-react";

type PlatformFeature = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const platformFeatures: PlatformFeature[] = [
  {
    icon: Search,
    title: "빠른 API 검색",
    description: "키워드와 분야를 기준으로 필요한 API를 빠르게 찾아보세요.",
  },
  {
    icon: GitCompareArrows,
    title: "간편한 비교",
    description: "제공 데이터와 사용 조건을 한눈에 살펴보고 비교해보세요.",
  },
  {
    icon: FlaskConical,
    title: "API 테스트",
    description: "연동 전에 요청을 보내고 실제 응답 데이터를 확인해보세요.",
  },
  {
    icon: FileText,
    title: "사용 문서",
    description: "엔드포인트와 파라미터, 응답 예제를 문서에서 확인하세요.",
  },
];

export default function MainFeature() {
  return (
    <section
      className="border-b py-20 sm:py-28"
      aria-labelledby="feature-title"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="flex items-center gap-1 text-xs text-muted-foreground sm:text-sm">
            <Star aria-hidden="true" className="size-4.5 text-emerald-500" />
            APIZOA 종류
          </span>
          <h2
            id="feature-title"
            className="font-cafe24 mt-3 text-3xl font-bold tracking-tight sm:text-5xl"
          >
            API 탐색에 필요한 모든 것
          </h2>
          <p className="mt-4 text-sm sm:text-[15px] sm:leading-6 text-muted-foreground">
            검색부터 테스트까지 API 선택에 필요한 정보를 제공합니다.
          </p>
        </div>

        <div className="mt-12 grid overflow-hidden rounded-xl border sm:grid-cols-2 lg:grid-cols-4">
          {platformFeatures.map(({ icon: Icon, title, description }) => (
            <article
              key={title}
              className="border-b p-6 last:border-b-0 sm:border-r sm:nth-[2]:border-r-0 lg:border-b-0 lg:nth-[2]:border-r"
            >
              <Icon
                aria-hidden="true"
                className="size-6 text-emerald-600 dark:text-emerald-400"
              />
              <h3 className="mt-6 font-cafe24 text-xl font-semibold">
                {title}
              </h3>
              <p className="mt-2 font-anyvid min-h-12 text-sm sm:text-[15px] sm:leading-6 text-muted-foreground">
                {description}
              </p>
              <span className="mt-6 flex items-center gap-1 font-anyvid text-sm">
                둘러보기
                <ChevronRight aria-hidden="true" className="size-4" />
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
