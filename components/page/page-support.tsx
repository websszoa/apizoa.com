import PageNav from "@/components/page/page-nav";
import PageSectionTitle from "@/components/page/page-section-title";
import PageSupportContent from "@/components/page/page-support-content";
import PageTitle from "@/components/page/page-title";
import {
  SUPPORT_CONTENT,
  SUPPORT_TYPES,
  type SupportType,
} from "@/lib/support";

type PageSupportProps = {
  currentType: SupportType;
};

export default function PageSupport({ currentType }: PageSupportProps) {
  const support =
    SUPPORT_TYPES.find((item) => item.type === currentType) ?? SUPPORT_TYPES[0];

  return (
    <>
      <PageTitle
        badge={SUPPORT_CONTENT.badge}
        title={SUPPORT_CONTENT.heroTitle}
        description={SUPPORT_CONTENT.heroDescription}
      />
      <PageNav
        ariaLabel={SUPPORT_CONTENT.navigationLabel}
        currentHref={support.href}
        items={SUPPORT_TYPES}
      />
      <PageSectionTitle
        eyebrow={SUPPORT_CONTENT.sectionEyebrow}
        title={`APIZOA ${support.label}`}
        description={SUPPORT_CONTENT.sectionDescription}
      />
      <PageSupportContent
        key={currentType}
        title={support.title}
        type={currentType}
      />
    </>
  );
}
