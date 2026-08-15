import {
  CircleHelp,
  FilePenLine,
  MessageCircleQuestion,
  Siren,
} from "lucide-react";
import { z } from "zod";

export const SUPPORT_FORM_SCHEMA = z.object({
  email: z
    .string()
    .trim()
    .min(1, "이메일을 입력해 주세요.")
    .email("올바른 이메일 주소를 입력해 주세요."),
  title: z
    .string()
    .trim()
    .min(2, "제목을 2자 이상 입력해 주세요.")
    .max(100, "제목은 100자 이하로 입력해 주세요."),
  site: z
    .string()
    .trim()
    .refine(
      (value) => !value || z.url().safeParse(value).success,
      "https://로 시작하는 올바른 주소를 입력해 주세요.",
    ),
  content: z
    .string()
    .trim()
    .min(10, "내용을 10자 이상 입력해 주세요.")
    .max(5000, "내용은 5,000자 이하로 입력해 주세요."),
  privacy: z
    .boolean()
    .refine((value) => value, "개인정보처리방침에 동의해 주세요."),
});

export type SupportFormValues = z.infer<typeof SUPPORT_FORM_SCHEMA>;

export const SUPPORT_TYPES = [
  {
    type: "inquiry",
    href: "/support?type=inquiry",
    label: "문의사항",
    title: "이용 문의 작성",
    guideTitle: "이용 문의 작성 안내",
    icon: MessageCircleQuestion,
  },
  {
    type: "registration",
    href: "/support?type=registration",
    label: "등록문의",
    title: "API 등록 작성",
    guideTitle: "API 등록 작성 안내",
    icon: FilePenLine,
  },
  {
    type: "report",
    href: "/support?type=report",
    label: "불편신고",
    title: "불편 신고 작성",
    guideTitle: "불편 신고 작성 안내",
    icon: Siren,
  },
  {
    type: "revision",
    href: "/support?type=revision",
    label: "수정요청",
    title: "정보 수정 작성",
    guideTitle: "정보 수정 작성 안내",
    icon: CircleHelp,
  },
];

export type SupportType = (typeof SUPPORT_TYPES)[number]["type"];

export const SUPPORT_GUIDE = [
  "문의하려는 API 또는 페이지 주소를 함께 남겨주세요.",
  "확인이 필요한 상황과 발생 과정을 구체적으로 작성해 주세요.",
  "정보 수정 요청은 확인 가능한 출처를 함께 알려주세요.",
  "답변을 받을 수 있는 이메일 주소를 정확히 입력해 주세요.",
];

export const SUPPORT_CONTENT = {
  badge: "SUPPORT",
  heroTitle: "무엇을 도와드릴까요?",
  heroDescription:
    "API 등록부터 이용 문의, 불편 신고와 정보 수정까지 빠르게 도와드리겠습니다.",
  navigationLabel: "고객 지원",
  sectionEyebrow: "고객 지원",
  sectionDescription:
    "내용을 남겨주시면 확인 후 입력하신 이메일로 답변드리겠습니다.",
  guideDescription:
    "아래 내용을 구체적으로 작성하면 더 빠르게 답변받을 수 있습니다.",
  processTitle: "문의 처리 안내",
  processDescription:
    "접수된 문의는 순차적으로 답변드립니다. 내용에 따라 추가 정보를 요청할 수 있습니다.",
  formDescription: "이메일, 제목, 내용은 필수로 작성해야 합니다.",
  fields: [
    {
      id: "support-email",
      name: "email",
      label: "이메일",
      placeholder: "이메일을 입력해 주세요!",
      type: "email",
      required: true,
    },
    {
      id: "support-title",
      name: "title",
      label: "제목",
      placeholder: "제목을 입력해 주세요!",
      type: "text",
      required: true,
    },
    {
      id: "support-site",
      name: "site",
      label: "사이트",
      placeholder: "사이트 주소를 입력해 주세요!",
      type: "url",
      required: false,
    },
  ],
  contentField: {
    id: "support-content",
    name: "content",
    label: "내용",
    placeholder: "내용을 적어주세요!",
  },
  privacyLabel: "개인정보처리방침에 동의합니다.",
  requiredLabel: "(필수)",
  privacyLinkLabel: "내용 보기",
  submitLabel: "작성하기",
} as const;
