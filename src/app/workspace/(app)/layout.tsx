import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { createSupabaseSsrClient } from "@/lib/supabase/ssr-client";
import { signOutAction } from "../actions";

export default async function AuthenticatedWorkspaceLayout({ children }: { children: ReactNode }) {
  let supabase;
  try {
    supabase = await createSupabaseSsrClient();
  } catch {
    redirect("/workspace/sign-in?error=auth-not-configured");
  }

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/workspace/sign-in");

  return (
    <div className="min-h-screen">
      <header className="border-b border-white/10 bg-[#0b1220]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div>
            <p className="text-lg font-bold">SlateLane <span className="text-sky-400">Workspace</span></p>
            <p className="text-xs text-slate-400">Signed in as {user.email}</p>
          </div>
          <form action={signOutAction}><button className="rounded-lg border border-white/15 px-4 py-2 text-sm text-slate-200 hover:bg-white/5">Sign out</button></form>
        </div>
      </header>
      <main>{children}</main>
    </div>
  );
}
