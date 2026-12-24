import Link from "next/link";
import { signInAction } from "../actions";

const errors: Record<string, string> = {
  "missing-fields": "Enter your email address and password.",
  "invalid-credentials": "The email or password is incorrect.",
  "auth-not-configured": "Workspace sign-in is not configured on this deployment yet.",
};

export default async function SignInPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; message?: string }>;
}) {
  const params = await searchParams;
  const error = params.error ? errors[params.error] : undefined;

  return (
    <section className="mx-auto flex min-h-screen w-full max-w-md flex-col justify-center px-6 py-16">
      <Link href="/" className="mb-10 text-sm text-sky-300 hover:text-sky-200">← SlateLane Dispatch</Link>
      <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 shadow-2xl shadow-black/30">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sky-300">SlateLane AI Workspace</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight">Sign in</h1>
        <p className="mt-2 text-sm leading-6 text-slate-400">Access your dispatch business workspace.</p>

        {error && <p role="alert" className="mt-6 rounded-xl border border-red-400/30 bg-red-400/10 p-3 text-sm text-red-200">{error}</p>}
        {params.message === "check-email" && <p role="status" className="mt-6 rounded-xl border border-emerald-400/30 bg-emerald-400/10 p-3 text-sm text-emerald-200">Check your email to confirm your account, then sign in.</p>}

        <form action={signInAction} className="mt-8 space-y-5">
          <label className="block text-sm font-medium text-slate-200">
            Email address
            <input name="email" type="email" autoComplete="email" required maxLength={320} className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none ring-sky-400/50 placeholder:text-slate-600 focus:ring-2" placeholder="you@company.com" />
          </label>
          <label className="block text-sm font-medium text-slate-200">
            Password
            <input name="password" type="password" autoComplete="current-password" required maxLength={128} className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none ring-sky-400/50 placeholder:text-slate-600 focus:ring-2" placeholder="Your password" />
          </label>
          <button className="w-full rounded-xl bg-sky-500 px-4 py-3 font-semibold text-white transition hover:bg-sky-400">Sign in to workspace</button>
        </form>
        <p className="mt-7 text-center text-sm text-slate-400">New to SlateLane? <Link href="/workspace/sign-up" className="font-semibold text-sky-300 hover:text-sky-200">Create an account</Link></p>
      </div>
      <p className="mt-6 text-center text-xs leading-5 text-slate-500">Customer workspace access is separate from the internal SlateLane operations CRM.</p>
    </section>
  );
}
