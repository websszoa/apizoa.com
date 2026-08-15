import { Braces, Search, Sparkles } from "lucide-react";

export default function MainHero() {
  return (
    <section className="relative -mt-px overflow-hidden border-b">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,var(--color-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-border)_1px,transparent_1px)] bg-[size:48px_48px] opacity-35 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
      />
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1fr_0.9fr] lg:px-8 lg:py-24">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border bg-background px-3 py-1.5 text-xs text-muted-foreground sm:text-sm">
            <Sparkles
              aria-hidden="true"
              className="size-3.5 text-emerald-500"
            />
            내가 직접 만드는 데이터 API 플랫폼
          </div>

          <h1 className="font-cafe24 text-balance whitespace-pre-line text-5xl leading-[1.1] font-bold tracking-tight sm:text-6xl lg:text-7xl">
            필요한 데이터를
            <br />
            <span className="text-emerald-600">바로 쓰는 API</span>로.
          </h1>

          <p className="mt-6 max-w-2xl text-pretty text-sm leading-5 text-muted-foreground sm:text-[15px] sm:leading-6">
            필요한 API를 빠르게 검색하고 비교해보세요.
            <br />
            실제로 필요한 데이터를 API 형태로 제공하는 데이터 API 플랫폼입니다.
          </p>
        </div>

        <div aria-hidden="true" className="relative mx-auto w-full max-w-xl">
          <div
            aria-hidden="true"
            className="absolute -inset-10 -z-10 rounded-full bg-emerald-500/10 blur-3xl"
          />
          <div className="overflow-hidden rounded-xl border bg-card">
            <div className="flex h-11 items-center gap-2 border-b px-4">
              <span className="size-2.5 rounded-full bg-red-400" />
              <span className="size-2.5 rounded-full bg-amber-400" />
              <span className="size-2.5 rounded-full bg-emerald-400" />
              <span className="ml-3 text-xs text-muted-foreground">
                api.apizoa.com/explore
              </span>
            </div>
            <div className="p-4 sm:p-6">
              <div className="flex items-center gap-3 rounded-lg border bg-background p-3">
                <Search
                  aria-hidden="true"
                  className="size-4 text-muted-foreground"
                />
                <span className="text-sm text-muted-foreground">
                  API를 검색해보세요
                </span>
                <span className="ml-auto rounded border px-1.5 py-0.5 text-[10px] text-muted-foreground">
                  ⌘ K
                </span>
              </div>
              <div className="mt-4 space-y-2">
                <div className="flex items-center gap-3 rounded-lg border p-3 transition-colors hover:bg-muted/50">
                  <div className="flex size-10 items-center justify-center rounded-md bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                    <Braces aria-hidden="true" className="size-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold">마라톤 API</p>
                    <p className="text-xs text-muted-foreground">
                      스포츠 · 대회 데이터
                    </p>
                  </div>
                  <span className="ml-auto rounded-full bg-muted px-2 py-1 text-[11px] text-muted-foreground">
                    활성
                  </span>
                </div>

                <div className="flex items-center gap-3 rounded-lg border p-3 transition-colors hover:bg-muted/50">
                  <div className="flex size-10 items-center justify-center rounded-md bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                    <Braces aria-hidden="true" className="size-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold">빠른 시작 가이드</p>
                    <p className="text-xs text-muted-foreground">
                      문서 · 요청 예제
                    </p>
                  </div>
                  <span className="ml-auto rounded-full bg-muted px-2 py-1 text-[11px] text-muted-foreground">
                    문서
                  </span>
                </div>

                <div className="flex items-center gap-3 rounded-lg border p-3 transition-colors hover:bg-muted/50">
                  <div className="flex size-10 items-center justify-center rounded-md bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                    <Braces aria-hidden="true" className="size-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold">API 테스트 콘솔</p>
                    <p className="text-xs text-muted-foreground">
                      개발 도구 · 샘플 응답
                    </p>
                  </div>
                  <span className="ml-auto rounded-full bg-muted px-2 py-1 text-[11px] text-muted-foreground">
                    도구
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
