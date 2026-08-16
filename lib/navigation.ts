import {
  FilePlus2,
  Gavel,
  LifeBuoy,
  Newspaper,
  Search,
  ScrollText,
  ShieldCheck,
  UserRound,
  type LucideIcon,
} from "lucide-react";

export interface NavigationItem {
  label: string;
  href: string;
}

export interface MenuItem extends NavigationItem {
  icon: LucideIcon;
}

export interface NavigationSection {
  title: string;
  links: NavigationItem[];
}

// 헤더 주요 메뉴
export const HEADER_MENU: NavigationItem[] = [
  { label: "검색", href: "/api-search" },
  { label: "소식", href: "/news?type=notice" },
  { label: "지원", href: "/support?type=inquiry" },
];

// 시작하기 사이드 시트 메뉴
export const SHEET_NAVIGATION: MenuItem[][] = [
  [
    { icon: Search, label: "검색", href: "/api-search" },
    { icon: Newspaper, label: "소식", href: "/news?type=notice" },
    { icon: LifeBuoy, label: "지원", href: "/support?type=inquiry" },
  ],
  [
    { icon: ScrollText, label: "이용약관", href: "/terms" },
    {
      icon: ShieldCheck,
      label: "개인정보처리방침",
      href: "/privacy",
    },
    { icon: Gavel, label: "운영 정책", href: "/policy" },
  ],
];

// 로그인 회원 메뉴
export const MEMBER_NAVIGATION: MenuItem[] = [
  { icon: UserRound, label: "마이페이지", href: "/mypage" },
  { icon: ShieldCheck, label: "관리자", href: "/admin" },
];

// 푸터 메뉴
export const FOOTER_NAVIGATION: NavigationSection[] = [
  {
    title: "서비스",
    links: [
      { label: "서비스 소개", href: "/about" },
      { label: "API 검색", href: "/api-search" },
    ],
  },
  {
    title: "소식",
    links: [
      { label: "공지사항", href: "/news?type=notice" },
      { label: "블로그", href: "/news?type=blog" },
      { label: "업데이트", href: "/news?type=changelog" },
      { label: "뉴스레터", href: "/news?type=newsletter" },
    ],
  },
  {
    title: "지원",
    links: [
      { label: "문의사항", href: "/support?type=inquiry" },
      { label: "등록문의", href: "/support?type=registration" },
      { label: "불편신고", href: "/support?type=report" },
      { label: "수정요청", href: "/support?type=revision" },
    ],
  },
  {
    title: "정책",
    links: [
      { label: "이용약관", href: "/terms" },
      { label: "개인정보처리방침", href: "/privacy" },
      { label: "운영 정책", href: "/policy" },
    ],
  },
];
