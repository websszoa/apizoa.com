import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { redirect } from "next/navigation";

import AdminNav from "@/components/admin/admin-nav";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default async function AdminLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/");

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .maybeSingle();
  if (profile?.role !== "admin") redirect("/");

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="mb-8 flex items-center gap-3">
        <span className="flex size-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600">
          <ShieldCheck aria-hidden="true" className="size-5" />
        </span>
        <div>
          <p className="text-xs font-medium text-muted-foreground">ADMIN</p>
          <h1 className="font-cafe24 text-3xl font-bold">관리자 페이지</h1>
        </div>
      </div>

      <div className="grid items-start gap-8 lg:grid-cols-[220px_minmax(0,1fr)]">
        <aside className="rounded-xl border bg-card p-4 lg:sticky lg:top-24">
          <AdminNav />
          <p className="mt-5 truncate border-t px-3 pt-4 text-xs text-muted-foreground">
            {user.email}
          </p>
        </aside>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
