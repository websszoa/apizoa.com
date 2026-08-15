import { NextResponse } from "next/server";

import { createClient } from "@/lib/supabase/server";
import { sendSignupNotification } from "@/lib/email";

export async function GET(request: Request) {
  const { origin, searchParams } = new URL(request.url);
  const code = searchParams.get("code");
  const requestedPath = searchParams.get("next") ?? "/";
  const next =
    requestedPath.startsWith("/") && !requestedPath.startsWith("//")
      ? requestedPath
      : "/";

  if (code) {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error) {
      const user = data.user;
      const createdAt = user?.created_at ? new Date(user.created_at).getTime() : 0;
      const lastSignInAt = user?.last_sign_in_at
        ? new Date(user.last_sign_in_at).getTime()
        : 0;
      const isNewSignup =
        Boolean(user?.email) && Math.abs(lastSignInAt - createdAt) < 60_000;

      if (user?.email && isNewSignup) {
        await sendSignupNotification({
          userId: user.id,
          email: user.email,
          name:
            user.user_metadata.full_name ??
            user.user_metadata.name ??
            "이름 없음",
          provider: user.app_metadata.provider ?? "google",
          joinedAt: new Intl.DateTimeFormat("ko-KR", {
            dateStyle: "long",
            timeStyle: "short",
            timeZone: "Asia/Seoul",
          }).format(new Date(user.created_at)),
        });
      }

      const forwardedHost = request.headers.get("x-forwarded-host");
      const forwardedProto = request.headers.get("x-forwarded-proto") ?? "https";

      if (forwardedHost) {
        return NextResponse.redirect(
          `${forwardedProto}://${forwardedHost}${next}`,
        );
      }

      return NextResponse.redirect(`${origin}${next}`);
    }
  }

  const errorUrl = new URL("/", origin);
  errorUrl.searchParams.set("authError", "oauth_callback_failed");
  return NextResponse.redirect(errorUrl);
}
