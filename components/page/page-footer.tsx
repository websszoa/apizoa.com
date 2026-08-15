import Link from "next/link";
import { Mail } from "lucide-react";
import { FOOTER_NAVIGATION } from "@/lib/navigation";
import {
  APP_CONTACT_EMAIL,
  APP_COPYRIGHT,
  APP_DESCRIPTION,
  APP_GITHUB_URL,
  APP_NAME,
} from "@/lib/constants";

export default function SiteFooter() {
  return (
    <footer id="site-footer" className="border-t bg-muted/20">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_2fr]">
          <div className="max-w-sm">
            <Link
              href="/"
              aria-label={`${APP_NAME} 홈`}
              className="font-cafe24 font-bold text-2xl leading-none text-emerald-600"
            >
              {APP_NAME}
            </Link>
            <p className="mt-5 text-sm leading-6 text-muted-foreground break-keep">
              {APP_DESCRIPTION}
            </p>
            <div className="mt-6 flex items-center gap-2">
              <Link
                href={APP_GITHUB_URL}
                aria-label="APIZOA GitHub"
                className="flex size-9 items-center justify-center rounded-md border bg-background text-muted-foreground transition-colors hover:text-foreground"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="size-4 fill-current"
                >
                  <path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.1c-3.3.7-4-1.6-4-1.6-.5-1.4-1.3-1.8-1.3-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3Z" />
                </svg>
              </Link>
              <Link
                href={`mailto:${APP_CONTACT_EMAIL}`}
                aria-label="APIZOA 이메일"
                className="flex size-9 items-center justify-center rounded-md border bg-background text-muted-foreground transition-colors hover:text-foreground"
              >
                <Mail aria-hidden="true" className="size-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {FOOTER_NAVIGATION.map((group) => (
              <nav key={group.title} aria-label={group.title}>
                <h2 className="font-cafe24 font-bold">{group.title}</h2>
                <ul className="mt-4 space-y-2">
                  {group.links.map((link) => {
                    const isExternal = link.href.startsWith("http");

                    return (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          target={isExternal ? "_blank" : undefined}
                          rel={isExternal ? "noreferrer" : undefined}
                          className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                        >
                          {link.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>{APP_COPYRIGHT}</p>
          <p>더 좋은 API를 찾는 가장 빠른 방법</p>
        </div>
      </div>
    </footer>
  );
}
