export const INQUIRY_TYPES = {
  inquiry: "문의사항",
  registration: "등록문의",
  report: "불편신고",
  revision: "수정요청",
} as const;

export type InquiryType = keyof typeof INQUIRY_TYPES;

export const INQUIRY_TYPE_STYLES: Record<InquiryType, string> = {
  inquiry: "border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-800 dark:bg-sky-950/50 dark:text-sky-300",
  registration:
    "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300",
  report:
    "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-300",
  revision:
    "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-300",
};

export const INQUIRY_STATUSES = {
  pending: "처리중",
  in_progress: "처리중",
  resolved: "답변완료",
  closed: "종료",
} as const;

export type InquiryStatus = keyof typeof INQUIRY_STATUSES;

export function formatAdminDate(value: string | null) {
  if (!value) return "-";
  return new Intl.DateTimeFormat("ko-KR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}
