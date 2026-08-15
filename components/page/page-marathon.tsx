import { CalendarDays, Database, MapPinned } from "lucide-react";

import PageTitle from "@/components/page/page-title";

export default function PageMarathon() {
  return (
    <PageTitle
      badge="MARATHON API"
      title="마라톤 API"
      description="국내 마라톤 대회의 일정, 접수 정보, 참가 비용과 개최 장소를 한곳에서 확인하고 활용해보세요."
      items={[
        { icon: Database, label: "JSON 응답" },
        { icon: CalendarDays, label: "2026·2027 일정" },
        { icon: MapPinned, label: "전국 대회 정보" },
      ]}
    />
  );
}
