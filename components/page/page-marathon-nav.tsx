"use client";

import { Braces, Database, FileText, Gauge } from "lucide-react";
import { usePathname } from "next/navigation";

import PageNav from "@/components/page/page-nav";

const items = [
  { href: "/apis/marathon", label: "개요", icon: Gauge },
  { href: "/apis/marathon/data", label: "데이터", icon: Database },
  { href: "/apis/marathon/docs", label: "문서", icon: FileText },
  { href: "/apis/marathon/test", label: "테스트", icon: Braces },
];

export default function PageMarathonNav() {
  const pathname = usePathname();

  return (
    <PageNav ariaLabel="마라톤 API 메뉴" currentHref={pathname} items={items} />
  );
}
