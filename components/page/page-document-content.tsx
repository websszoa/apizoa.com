"use client";

import { Trophy } from "lucide-react";
import { useEffect, useState } from "react";

import type { LegalDocument } from "@/lib/document";
import { cn } from "@/lib/utils";

type PageDocumentContentProps = {
  document: LegalDocument;
};

export default function PageDocumentContent({
  document,
}: PageDocumentContentProps) {
  const [activeSection, setActiveSection] = useState(document.sections[0]?.id);

  useEffect(() => {
    const sections = document.sections
      .map((section) => window.document.getElementById(section.id))
      .filter((section): section is HTMLElement => section !== null);

    const updateActiveSection = () => {
      const isAtBottom =
        window.innerHeight + window.scrollY >=
        window.document.documentElement.scrollHeight - 2;
      const active = isAtBottom
        ? sections.at(-1)
        : [...sections]
            .reverse()
            .find((section) => section.getBoundingClientRect().top <= 180);

      setActiveSection(active?.id ?? sections[0]?.id);
    };

    const animationFrame = window.requestAnimationFrame(updateActiveSection);
    window.addEventListener("scroll", updateActiveSection, { passive: true });

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("scroll", updateActiveSection);
    };
  }, [document.sections]);

  return (
    <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 sm:pb-16 lg:px-8">
      <div className="grid items-start gap-12 lg:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="rounded-xl border bg-card p-5 lg:sticky lg:top-36">
          <h3 className="flex items-center gap-2 border-b pb-4 font-cafe24 text-lg font-bold">
            <Trophy aria-hidden="true" className="mt-0.5 size-5" />
            문서 목차
          </h3>
          <ol className="mt-3 space-y-1">
            {document.sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className={cn(
                    "block rounded-lg px-3 py-2.5 text-sm leading-5 text-muted-foreground transition-colors hover:bg-emerald-500/10 hover:text-emerald-700",
                    activeSection === section.id &&
                      "bg-emerald-500/10 font-medium text-emerald-700",
                  )}
                >
                  {section.title}
                </a>
              </li>
            ))}
          </ol>
        </aside>

        <article className="min-w-0 divide-y">
          {document.sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="scroll-mt-36 py-10 first:pt-0"
            >
              <h3 className="font-cafe24 text-2xl font-bold sm:text-3xl">
                {section.title}
              </h3>
              <div className="mt-6 space-y-4 text-sm leading-7 text-muted-foreground sm:text-[15px]">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {section.items && (
                  <ol className="list-decimal space-y-1 pl-6 marker:font-medium marker:text-foreground sm:space-y-2">
                    {section.items.map((item) => (
                      <li key={item} className="pl-1">
                        {item}
                      </li>
                    ))}
                  </ol>
                )}
              </div>
            </section>
          ))}
        </article>
      </div>
    </section>
  );
}
