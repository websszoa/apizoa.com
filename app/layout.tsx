import type { Metadata } from "next";
import localFont from "next/font/local";
import { GoogleAnalytics } from "@next/third-parties/google";
import { cn } from "@/lib/utils";
import { Toaster } from "@/components/ui/sonner";

import {
  APP_CONTACT_EMAIL,
  APP_DESCRIPTION,
  APP_GOOGLE_ANALYTICS_ID,
  APP_KEYWORDS,
  APP_NAME,
  APP_SHORT_DESCRIPTION,
  APP_SITE_URL,
  APP_SLOGAN,
} from "@/lib/constants";

import "./globals.css";

const cafe24 = localFont({
  src: [
    {
      path: "../public/fonts/Cafe24PROSlimAir.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../public/fonts/Cafe24PROSlimFit.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/Cafe24PROSlimMax.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-cafe24-source",
});

const nanum = localFont({
  src: "../public/fonts/nanum-square-neo.woff2",
  display: "swap",
  variable: "--font-nanum-source",
});

const anyvid = localFont({
  src: "../public/fonts/anyvid.woff2",
  display: "swap",
  variable: "--font-anyvid-source",
});

const paperlogy = localFont({
  src: [
    { path: "../public/fonts/Paperlogy-4Regular.woff2", weight: "400" },
    { path: "../public/fonts/Paperlogy-5Medium.woff2", weight: "500" },
    { path: "../public/fonts/Paperlogy-6SemiBold.woff2", weight: "600" },
    { path: "../public/fonts/Paperlogy-9Black.woff2", weight: "900" },
  ],
  display: "swap",
  preload: false,
  variable: "--font-paperlogy-source",
});

export const metadata: Metadata = {
  metadataBase: new URL(APP_SITE_URL),
  title: {
    default: `${APP_NAME} - ${APP_SLOGAN}`,
    template: `%s | ${APP_NAME}`,
  },
  description: APP_DESCRIPTION,
  applicationName: APP_NAME,
  keywords: APP_KEYWORDS.split(",").map((keyword) => keyword.trim()),
  authors: [{ name: "webstoryboy", url: APP_SITE_URL }],
  creator: "webstoryboy",
  publisher: APP_NAME,
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/icons/favicon.svg", type: "image/svg+xml" },
      { url: "/icons/icon192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/icons/icon192.png", sizes: "192x192" }],
  },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: APP_SITE_URL,
    siteName: APP_NAME,
    title: `${APP_NAME} - ${APP_SLOGAN}`,
    description: APP_DESCRIPTION,
  },
  twitter: {
    card: "summary",
    title: `${APP_NAME} - ${APP_SLOGAN}`,
    description: APP_SHORT_DESCRIPTION,
    images: ["/icons/icon512.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  category: "technology",
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${APP_SITE_URL}/#website`,
      url: APP_SITE_URL,
      name: APP_NAME,
      alternateName: APP_NAME,
      description: APP_DESCRIPTION,
      inLanguage: "ko-KR",
      publisher: { "@id": `${APP_SITE_URL}/#organization` },
    },
    {
      "@type": "Organization",
      "@id": `${APP_SITE_URL}/#organization`,
      name: APP_NAME,
      url: APP_SITE_URL,
      email: APP_CONTACT_EMAIL,
      logo: `${APP_SITE_URL}/icons/icon512.png`,
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full">
      <body
        className={cn(
          "flex min-h-full flex-col font-nanum",
          cafe24.variable,
          nanum.variable,
          anyvid.variable,
          paperlogy.variable,
        )}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        {children}
        <Toaster
          richColors
          position="top-center"
          toastOptions={{
            classNames: {
              title: "font-anyvid",
              description: "font-anyvid",
            },
          }}
        />
        {process.env.NODE_ENV === "production" && (
          <GoogleAnalytics gaId={APP_GOOGLE_ANALYTICS_ID} />
        )}
      </body>
    </html>
  );
}
