import PageDocumentContent from "@/components/page/page-document-content";
import PageSectionTitle from "@/components/page/page-section-title";
import PageNav from "@/components/page/page-nav";
import PageTitle from "@/components/page/page-title";

import { DOCUMENT_TABS, type LegalDocument } from "@/lib/document";

type PageDocumentProps = {
  currentPath: string;
  document: LegalDocument;
};

export default function PageDocument({
  currentPath,
  document,
}: PageDocumentProps) {
  return (
    <>
      <PageTitle
        badge="POLICY"
        title="APIZOA 서비스 정책을 확인해보세요"
        description={document.description}
      />
      <PageNav
        ariaLabel="서비스 정책"
        currentHref={currentPath}
        items={DOCUMENT_TABS}
      />
      <PageSectionTitle
        eyebrow="서비스 정책"
        title={`APIZOA ${document.title}`}
        description={document.description}
      />
      <PageDocumentContent document={document} />
    </>
  );
}
