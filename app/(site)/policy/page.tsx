import type { Metadata } from "next";

import PageDocument from "@/components/page/page-document";
import { POLICY_DOCUMENT } from "@/lib/document";

export const metadata: Metadata = {
  title: "운영 정책",
  description: "APIZOA API 정보와 콘텐츠의 운영 기준을 안내합니다.",
  alternates: { canonical: "/policy" },
};

export default function PolicyPage() {
  return <PageDocument currentPath="/policy" document={POLICY_DOCUMENT} />;
}
