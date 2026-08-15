import {
  NEWS_CONTENT,
  NEWS_ITEMS,
  NEWS_TYPES,
  type NewsType,
} from "@/lib/news";

import PageNav from "@/components/page/page-nav";
import PageNewsContent from "@/components/page/page-news-content";
import PageSectionTitle from "@/components/page/page-section-title";
import PageTitle from "@/components/page/page-title";

type PageNewsProps = {
  currentType: NewsType;
};

export default function PageNews({ currentType }: PageNewsProps) {
  const news =
    NEWS_TYPES.find((item) => item.type === currentType) ?? NEWS_TYPES[0];
  const items = NEWS_ITEMS.filter((item) => item.type === news.type);

  return (
    <>
      <PageTitle
        badge={NEWS_CONTENT.badge}
        title={NEWS_CONTENT.heroTitle}
        description={NEWS_CONTENT.heroDescription}
      />

      <PageNav
        ariaLabel={NEWS_CONTENT.navigationLabel}
        currentHref={news.href}
        items={NEWS_TYPES}
      />

      <PageSectionTitle
        eyebrow={NEWS_CONTENT.sectionEyebrow}
        title={`APIZOA ${news.title}`}
        description={news.description}
      />
      <PageNewsContent items={items} />
    </>
  );
}
