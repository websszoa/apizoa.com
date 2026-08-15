import { BookOpenText } from "lucide-react";

const items = [
  ["overview", "시작하기"],
  ["list", "목록 조회"],
  ["detail", "상세 조회"],
  ["response", "응답 구조"],
  ["schemas", "데이터 타입"],
  ["errors", "오류 응답"],
] as const;

export default function PageMarathonDocsNav() {
  return (
    <nav aria-label="API 문서 목차" className="rounded-xl border bg-card p-4">
      <p className="flex items-center gap-2 border-b px-2 pb-3 text-sm font-bold">
        <BookOpenText aria-hidden="true" className="size-4" />
        문서 목차
      </p>
      <ol className="mt-2 space-y-1">
        {items.map(([id, label]) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className="block rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-emerald-500/10 hover:text-emerald-700"
            >
              {label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
