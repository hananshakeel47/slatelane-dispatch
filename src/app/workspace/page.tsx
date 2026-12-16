import Link from "next/link";
import { redirect } from "next/navigation";
import { signOutAction } from "./actions";
import { createSaasServerClient } from "@/lib/supabase/saas-server";

const modules = [
  ["01", "Business analyzer", "Understand your services, lanes, equipment and ideal customer profile.", "In development"],
  ["02", "Company discovery", "Research relevant shippers, brokers, carriers and logistics businesses.", "Planned"],
  ["03", "Prospect workspace", "Save prospects, record source details and organize qualification.", "Planned"],
  ["04", "AI outreach", "Prepare personalized messages for review before sending.", "Planned"],
];

export default async function CustomerWorkspacePage() {
  const supabase = await createSaasServerClient();
  const { data, error } = await supabase.auth.getClaims();

  if (error || !data?.claims) {
    redirect("/workspace/login");
  }

  const email = typeof data.claims.email === "string" ? data.claims.email : "Signed-in account";

  return (
    <main className="min-h-screen bg-[#070b12] text-white">
      <header className="border-b border-white/10 bg-[#0a111c]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <Link href="/ai" className="flex items-center gap-2 text-base font-bold">SlateLane <span className="text-sky-400">AI</span></Link>
          <div className="flex items-center gap-4">
            <span className="hidden text-xs text-slate-400 sm:inline">{email}</span>
            <form action={signOutAction}>
              <button className="rounded-lg border border-white/10 px-3 py-2 text-xs font-semibold text-slate-300 transition hover:border-white/25 hover:text-white">Sign out</button>
            </form>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-400">Customer workspace</p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Your business development hub</h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">Your account is authenticated. Organization setup, prospect data and AI workflows will be enabled in subsequent rollout steps.</p>
          </div>
          <span className="w-fit rounded-full border border-amber-400/20 bg-amber-400/10 px-3 py-1.5 text-xs font-semibold text-amber-200">Foundation preview</span>
        </div>

        <section className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {modules.map(([number, title, description, status]) => (
            <article key={number} className="rounded-2xl border border-white/10 bg-[#0c1522] p-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-sky-400">{number}</span>
                <span className="rounded-full bg-white/[0.05] px-2 py-1 text-[9px] text-slate-400">{status}</span>
              </div>
              <h2 className="mt-6 text-base font-semibold">{title}</h2>
              <p className="mt-3 text-xs leading-6 text-slate-400">{description}</p>
            </article>
          ))}
        </section>

        <section className="mt-6 rounded-2xl border border-sky-400/20 bg-sky-400/[0.05] p-6 sm:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-sky-300">Next onboarding step</p>
          <h2 className="mt-3 text-xl font-semibold">Set up your trucking business workspace</h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">We will add organization creation, team invitations, business type, equipment, operating lanes and ideal-customer preferences after the isolated organization database and access policies are reviewed.</p>
          <p className="mt-5 text-xs text-slate-500">No carrier records, internal CRM data or campaign sending controls are exposed in this preview.</p>
        </section>
      </div>
    </main>
  );
}
