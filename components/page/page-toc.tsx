import type { TableOfContentsItem } from "@/lib/news";

type PageTocProps = {
  items: TableOfContentsItem[];
};

export default function PageToc({ items }: PageTocProps) {
  if (items.length === 0) return null;

  return (
    <nav aria-label="본문 목차" className="mt-6 border-t pt-5">
      <p className="px-3 text-xs font-bold text-foreground">본문 목차</p>
      <ol className="mt-2 space-y-1">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className="block rounded-lg px-3 py-2 text-sm leading-5 text-muted-foreground transition-colors hover:bg-emerald-500/10 hover:text-emerald-700"
            >
              {item.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
