import type { Metadata } from "next";

import PageDocument from "@/components/page/page-document";
import { PRIVACY_DOCUMENT } from "@/lib/document";

export const metadata: Metadata = {
  title: "개인정보처리방침",
  description:
    "APIZOA의 개인정보 처리 목적, 항목, 보유 기간과 이용자 권리를 안내합니다.",
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPage() {
  return <PageDocument currentPath="/privacy" document={PRIVACY_DOCUMENT} />;
}
