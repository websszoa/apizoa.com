type PageSectionTitleProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export default function PageSectionTitle({
  eyebrow,
  title,
  description,
}: PageSectionTitleProps) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div>
        <p className="text-sm font-bold text-emerald-600">{eyebrow}</p>
        <h2 className="mt-3 font-cafe24 text-3xl font-bold sm:text-4xl">
          {title}
        </h2>
        <p className="mt-4 text-sm leading-6 text-muted-foreground sm:text-[15px]">
          {description}
        </p>
      </div>
    </section>
  );
}
