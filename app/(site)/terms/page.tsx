import type { Metadata } from "next";
import { TERMS_DOCUMENT } from "@/lib/document";
import PageDocument from "@/components/page/page-document";

export const metadata: Metadata = {
  title: "이용약관",
  description: "APIZOA 서비스 이용 조건과 권리 및 의무를 안내합니다.",
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsPage() {
  return <PageDocument currentPath="/terms" document={TERMS_DOCUMENT} />;
}
