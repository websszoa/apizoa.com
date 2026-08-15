import Link from "next/link";
import { cn } from "@/lib/utils";
import { ArrowRight, Code2, Globe2 } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export default function MainCta() {
  return (
    <section className="py-20 sm:py-28" aria-labelledby="cta-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl border bg-foreground px-6 py-14 text-center text-background sm:px-12 sm:py-20">
          <Globe2
            aria-hidden="true"
            className="absolute -top-16 -right-16 size-64 opacity-5"
          />
          <Code2
            aria-hidden="true"
            className="absolute -bottom-12 -left-12 size-48 opacity-5"
          />
          <h2
            id="cta-title"
            className="font-cafe24 relative text-3xl leading-[1.2] font-bold tracking-tight sm:text-5xl"
          >
            다음 프로젝트에 필요한 API,
            <br />
            지금 찾아보세요
          </h2>
          <p className="relative mx-auto mt-7 max-w-xl text-background/65">
            수많은 API를 직접 검색하는 대신 APIZOA에서 한 번에 비교하세요.
          </p>
          <Link
            href="/api-search"
            className={cn(
              buttonVariants({ size: "lg" }),
              "relative mt-8 bg-emerald-400 px-5 text-white hover:bg-emerald-300",
            )}
          >
            <span className="text-optical-center">무료로 시작하기</span>
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
