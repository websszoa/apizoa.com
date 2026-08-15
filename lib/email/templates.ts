import { APP_NAME, APP_SITE_URL } from "@/lib/constants";

type EmailTemplate = {
  subject: string;
  html: string;
  text: string;
};

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function row(label: string, value: string) {
  return `<tr>
    <td style="width:110px;padding:10px 0;color:#64748b;font-size:13px;vertical-align:top;">${escapeHtml(label)}</td>
    <td style="padding:10px 0;color:#0f172a;font-size:14px;line-height:1.6;word-break:break-all;">${escapeHtml(value)}</td>
  </tr>`;
}

function layout({
  eyebrow,
  title,
  description,
  content,
}: {
  eyebrow: string;
  title: string;
  description: string;
  content: string;
}) {
  return `<!doctype html>
<html lang="ko">
  <body style="margin:0;padding:0;background:#f1f5f9;font-family:Arial,'Apple SD Gothic Neo',sans-serif;color:#0f172a;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f1f5f9;padding:32px 16px;">
      <tr><td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;background:#ffffff;border:1px solid #e2e8f0;border-radius:16px;overflow:hidden;">
          <tr><td style="height:6px;background:#10b981;"></td></tr>
          <tr><td style="padding:36px 36px 18px;">
            <p style="margin:0 0 12px;color:#059669;font-size:12px;font-weight:700;letter-spacing:1.5px;">${escapeHtml(eyebrow)}</p>
            <h1 style="margin:0;color:#0f172a;font-size:25px;line-height:1.35;">${escapeHtml(title)}</h1>
            <p style="margin:12px 0 0;color:#64748b;font-size:14px;line-height:1.7;">${escapeHtml(description)}</p>
          </td></tr>
          <tr><td style="padding:10px 36px 36px;">${content}</td></tr>
          <tr><td style="padding:20px 36px;background:#f8fafc;border-top:1px solid #e2e8f0;color:#94a3b8;font-size:12px;">
            ${APP_NAME} · <a href="${APP_SITE_URL}" style="color:#059669;text-decoration:none;">${APP_SITE_URL}</a>
          </td></tr>
        </table>
      </td></tr>
    </table>
  </body>
</html>`;
}

export function createSignupEmail({
  email,
  name,
  provider,
  joinedAt,
}: {
  email: string;
  name: string;
  provider: string;
  joinedAt: string;
}): EmailTemplate {
  const subject = `[${APP_NAME}] 새로운 회원이 가입했습니다`;
  const details = [
    ["이름", name],
    ["이메일", email],
    ["가입 방식", provider],
    ["가입 일시", joinedAt],
  ];
  const content = `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-top:1px solid #e2e8f0;border-bottom:1px solid #e2e8f0;">${details.map(([label, value]) => row(label, value)).join("")}</table>`;

  return {
    subject,
    html: layout({
      eyebrow: "NEW MEMBER",
      title: "새로운 회원가입",
      description: "APIZOA에 새로운 회원이 가입했습니다.",
      content,
    }),
    text: `${subject}\n\n${details.map(([label, value]) => `${label}: ${value}`).join("\n")}`,
  };
}

export function createInquiryEmail({
  type,
  email,
  title,
  site,
  content: inquiryContent,
  receivedAt,
}: {
  type: string;
  email: string;
  title: string;
  site: string;
  content: string;
  receivedAt: string;
}): EmailTemplate {
  const subject = `[${APP_NAME}] ${type}이 접수되었습니다`;
  const details = [
    ["문의 유형", type],
    ["이메일", email],
    ["제목", title],
    ["사이트", site || "-"],
    ["접수 일시", receivedAt],
  ];
  const detailRows = details.map(([label, value]) => row(label, value)).join("");
  const message = escapeHtml(inquiryContent).replaceAll("\n", "<br />");
  const content = `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-top:1px solid #e2e8f0;">${detailRows}</table>
    <div style="margin-top:20px;padding:20px;background:#f8fafc;border-radius:10px;color:#334155;font-size:14px;line-height:1.8;word-break:break-word;">${message}</div>`;

  return {
    subject,
    html: layout({
      eyebrow: "NEW INQUIRY",
      title: "새로운 문의 접수",
      description: "관리자 페이지에서 문의를 확인하고 답변해 주세요.",
      content,
    }),
    text: `${subject}\n\n${details.map(([label, value]) => `${label}: ${value}`).join("\n")}\n\n문의 내용\n${inquiryContent}`,
  };
}
