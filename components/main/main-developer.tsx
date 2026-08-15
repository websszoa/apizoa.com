import { Check, Terminal, Sun } from "lucide-react";

const benefits = [
  "검증된 API 정보와 명확한 사용 조건",
  "바로 활용할 수 있는 요청 및 응답 예제",
  "검색, 테스트, 문서 확인을 잇는 개발 흐름",
];

export default function MainDeveloper() {
  return (
    <section
      className="border-b bg-muted/25 py-20 sm:py-28"
      aria-labelledby="developer-title"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <span className="flex items-center gap-1 text-xs text-muted-foreground sm:text-sm">
            <Sun aria-hidden="true" className="size-4.5 text-emerald-500" />
            개발자 중심
          </span>
          <h2
            id="developer-title"
            className="font-cafe24 mt-3 text-3xl leading-[1.2] font-bold tracking-tight sm:text-5xl"
          >
            검색부터 연동까지
            <br />
            흐름을 끊지 마세요
          </h2>
          <p className="mt-5 text-sm sm:text-[15px] sm:leading-6 text-muted-foreground">
            문서를 오가며 비교하는 시간을 줄이고, 검증된 정보와 예제 코드로 더
            빠르게 개발하세요.
          </p>
          <ul className="mt-7 space-y-2">
            {benefits.map((benefit) => (
              <li
                key={benefit}
                className="flex items-center gap-2 font-anyvid text-sm sm:text-[15px] text-muted-foreground"
              >
                <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                  <Check aria-hidden="true" className="size-3.5" />
                </span>
                <span className="text-sm font-medium sm:text-base">
                  {benefit}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="overflow-hidden rounded-xl border bg-[#111811] text-zinc-300 shadow-2xl">
          <div className="flex h-12 items-center border-b border-white/10 px-4">
            <Terminal
              aria-hidden="true"
              className="mr-2 size-4 text-emerald-400"
            />
            <span className="text-xs">Quick start</span>
            <span className="ml-auto rounded bg-white/5 px-2 py-1 text-[10px]">
              JavaScript
            </span>
          </div>
          <pre className="overflow-x-auto p-5 text-sm leading-7 sm:p-7">
            <code>
              <span className="text-purple-300">const</span>{" "}
              <span className="text-sky-300">response</span> ={" "}
              <span className="text-purple-300">await</span>{" "}
              <span className="text-amber-200">fetch</span>(
              <span className="text-emerald-300">
                &quot;https://api.apizoa.com/v1/data&quot;
              </span>
              , {"{"}
              {"\n  "}headers: {"{"}
              {"\n    "}
              <span className="text-sky-300">Authorization</span>:{" "}
              <span className="text-emerald-300">
                &quot;Bearer YOUR_API_KEY&quot;
              </span>
              {"\n  }"}
              {"\n}"});
              {"\n\n"}
              <span className="text-purple-300">const</span>{" "}
              <span className="text-sky-300">data</span> ={" "}
              <span className="text-purple-300">await</span> response.
              <span className="text-amber-200">json</span>();
            </code>
          </pre>
        </div>
      </div>
    </section>
  );
}
