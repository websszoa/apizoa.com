import type { Metadata } from "next";

import PageSupport from "@/components/page/page-support";
import { SUPPORT_TYPES, type SupportType } from "@/lib/support";

export const metadata: Metadata = {
  title: "고객 지원",
  description:
    "APIZOA API 등록, 이용 문의, 불편 신고와 정보 수정 요청을 접수합니다.",
  alternates: { canonical: "/support" },
};

type SupportPageProps = {
  searchParams: Promise<{ type?: string }>;
};

export default async function SupportPage({ searchParams }: SupportPageProps) {
  const params = await searchParams;
  const currentType = SUPPORT_TYPES.some((item) => item.type === params.type)
    ? (params.type as SupportType)
    : "inquiry";

  return <PageSupport currentType={currentType} />;
}
