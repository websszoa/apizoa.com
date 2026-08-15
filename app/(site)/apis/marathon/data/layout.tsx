import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "마라톤 API 데이터",
  description: "국내 마라톤 대회 일정과 장소 데이터를 검색하고 확인하세요.",
  alternates: { canonical: "/apis/marathon/data" },
};

export default function MarathonDataLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
