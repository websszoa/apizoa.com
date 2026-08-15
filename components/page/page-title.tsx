import { FileText, type LucideIcon } from "lucide-react";

type PageTitleProps = {
  badge: string;
  title: string;
  description: string;
  items?: Array<{ icon: LucideIcon; label: string }>;
};

export default function PageTitle({
  badge,
  title,
  description,
  items = [],
}: PageTitleProps) {
  return (
    <section className="border-b bg-[radial-gradient(circle_at_65%_30%,color-mix(in_oklch,var(--color-emerald-500)_10%,transparent),transparent_42%)]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-center px-4 py-16 text-center sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <span className="inline-flex items-center gap-2 rounded-full border bg-background/80 px-4 py-2 text-xs font-medium text-muted-foreground">
          <FileText aria-hidden="true" className="size-4 text-emerald-500" />
          {badge}
        </span>
        <h1 className="mt-4 font-cafe24 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-[15px]">
          {description}
        </p>
        {items.length > 0 && (
          <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 font-nanum text-sm text-muted-foreground">
            {items.map(({ icon: Icon, label }) => (
              <span key={label} className="flex items-center gap-1.5">
                <Icon
                  aria-hidden="true"
                  className="size-4 text-emerald-500"
                />
                {label}
              </span>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
