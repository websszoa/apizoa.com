import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "마라톤 API 테스트",
  description: "조건을 선택하고 마라톤 API의 실제 JSON 응답을 테스트하세요.",
  alternates: { canonical: "/apis/marathon/test" },
};

export default function MarathonTestLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
