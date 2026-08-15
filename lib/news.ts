import { readFile } from "node:fs/promises";
import path from "node:path";

import { Bell, BookOpenText, Mail, RefreshCw } from "lucide-react";
import type { ComponentType } from "react";

import { createHeadingId } from "@/lib/utils";

import DataUsaApiGuide, {
  metadata as dataUsaApiGuideMetadata,
} from "@/content/blog/data-usa-api-guide.mdx";
import AugustApiPicks, {
  metadata as augustApiPicksMetadata,
} from "@/content/newsletters/august-api-picks.mdx";
import NewsletterComingSoon, {
  metadata as newsletterComingSoonMetadata,
} from "@/content/newsletters/newsletter-coming-soon.mdx";
import ApiErrorHandling, {
  metadata as apiErrorHandlingMetadata,
} from "@/content/blog/api-error-handling.mdx";
import FindingTheRightApi, {
  metadata as findingTheRightApiMetadata,
} from "@/content/blog/finding-the-right-api.mdx";
import OpenApisKoreaGuide, {
  metadata as openApisKoreaGuideMetadata,
} from "@/content/blog/open-apis-korea-guide.mdx";
import InitialRelease, {
  metadata as initialReleaseMetadata,
} from "@/content/changelog/initial-release.mdx";
import NavigationImprovements, {
  metadata as navigationImprovementsMetadata,
} from "@/content/changelog/navigation-improvements.mdx";
import ServicePolicyOpen, {
  metadata as servicePolicyOpenMetadata,
} from "@/content/notices/service-policy-open.mdx";
import WelcomeToApizoa, {
  metadata as welcomeToApizoaMetadata,
} from "@/content/notices/welcome-to-apizoa.mdx";

export const NEWS_TYPES = [
  {
    type: "notice",
    href: "/news?type=notice",
    label: "공지사항",
    title: "공지사항",
    description: "서비스 운영과 이용에 필요한 주요 안내를 확인해 보세요.",
    icon: Bell,
  },
  {
    type: "blog",
    href: "/news?type=blog",
    label: "블로그",
    title: "블로그",
    description: "API와 데이터 활용에 도움이 되는 이야기를 전해드립니다.",
    icon: BookOpenText,
  },
  {
    type: "changelog",
    href: "/news?type=changelog",
    label: "업데이트",
    title: "업데이트",
    description: "새롭게 추가되거나 개선된 APIZOA의 기능을 소개합니다.",
    icon: RefreshCw,
  },
  {
    type: "newsletter",
    href: "/news?type=newsletter",
    label: "뉴스레터",
    title: "뉴스레터",
    description: "새로운 API와 데이터 소식을 한눈에 확인해 보세요.",
    icon: Mail,
  },
];

export type NewsType = (typeof NEWS_TYPES)[number]["type"];

const NEWS_FOLDERS: Record<NewsType, string> = {
  notice: "notices",
  blog: "blog",
  changelog: "changelog",
  newsletter: "newsletters",
};

export type TableOfContentsItem = {
  id: string;
  title: string;
};

export type NewsItem = {
  slug: string;
  type: NewsType;
  title: string;
  description: string;
  date: string;
  Content: ComponentType;
};

export const NEWS_CONTENT = {
  badge: "NEWS",
  heroTitle: "APIZOA의 새로운 소식을 만나보세요",
  heroDescription:
    "서비스 공지부터 API 활용 이야기와 업데이트까지 한곳에서 전해드립니다.",
  navigationLabel: "소식 메뉴",
  sectionEyebrow: "APIZOA 소식",
  emptyTitle: "아직 등록된 소식이 없습니다.",
  emptyDescription: "새로운 소식이 준비되는 대로 빠르게 전해드리겠습니다.",
};

type NewsMetadata = Omit<NewsItem, "Content">;

function createNewsItem(
  metadata: NewsMetadata,
  Content: ComponentType,
): NewsItem {
  return { ...metadata, Content };
}

export const NEWS_ITEMS: NewsItem[] = [
  createNewsItem(welcomeToApizoaMetadata as NewsMetadata, WelcomeToApizoa),
  createNewsItem(servicePolicyOpenMetadata as NewsMetadata, ServicePolicyOpen),
  createNewsItem(
    findingTheRightApiMetadata as NewsMetadata,
    FindingTheRightApi,
  ),
  createNewsItem(apiErrorHandlingMetadata as NewsMetadata, ApiErrorHandling),
  createNewsItem(dataUsaApiGuideMetadata as NewsMetadata, DataUsaApiGuide),
  createNewsItem(
    openApisKoreaGuideMetadata as NewsMetadata,
    OpenApisKoreaGuide,
  ),
  createNewsItem(initialReleaseMetadata as NewsMetadata, InitialRelease),
  createNewsItem(
    navigationImprovementsMetadata as NewsMetadata,
    NavigationImprovements,
  ),
  createNewsItem(
    newsletterComingSoonMetadata as NewsMetadata,
    NewsletterComingSoon,
  ),
  createNewsItem(augustApiPicksMetadata as NewsMetadata, AugustApiPicks),
];

export async function getNewsTableOfContents(
  type: NewsType,
  slug: string,
): Promise<TableOfContentsItem[]> {
  const filePath = path.join(
    process.cwd(),
    "content",
    NEWS_FOLDERS[type],
    `${slug}.mdx`,
  );
  const source = await readFile(filePath, "utf8");

  return Array.from(source.matchAll(/^##\s+(.+)$/gm), ([, title]) => {
    const plainTitle = title.replace(/[*_`]/g, "").trim();

    return {
      id: createHeadingId(plainTitle),
      title: plainTitle,
    };
  });
}
