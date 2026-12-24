import Link from "next/link";
import { signUpAction } from "../actions";

const errors: Record<string, string> = {
  "invalid-input": "Enter your name and email, and use a password with at least 10 characters.",
  "signup-failed": "We could not create the account. Check the details or try again later.",
  "auth-not-configured": "Account registration is not configured on this deployment yet.",
};

export default async function SignUpPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const params = await searchParams;
  const error = params.error ? errors[params.error] : undefined;

  return (
    <section className="mx-auto flex min-h-screen w-full max-w-md flex-col justify-center px-6 py-16">
      <Link href="/" className="mb-10 text-sm text-sky-300 hover:text-sky-200">← SlateLane Dispatch</Link>
      <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 shadow-2xl shadow-black/30">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sky-300">SlateLane AI Workspace</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight">Create your account</h1>
        <p className="mt-2 text-sm leading-6 text-slate-400">Set up a workspace for your trucking business.</p>
        {error && <p role="alert" className="mt-6 rounded-xl border border-red-400/30 bg-red-400/10 p-3 text-sm text-red-200">{error}</p>}
        <form action={signUpAction} className="mt-8 space-y-5">
          <label className="block text-sm font-medium text-slate-200">
            Full name
            <input name="name" type="text" autoComplete="name" required maxLength={120} className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none ring-sky-400/50 focus:ring-2" placeholder="Your name" />
          </label>
          <label className="block text-sm font-medium text-slate-200">
            Work email
            <input name="email" type="email" autoComplete="email" required maxLength={320} className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none ring-sky-400/50 focus:ring-2" placeholder="you@company.com" />
          </label>
          <label className="block text-sm font-medium text-slate-200">
            Password
            <input name="password" type="password" autoComplete="new-password" required minLength={10} maxLength={128} className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none ring-sky-400/50 focus:ring-2" placeholder="At least 10 characters" />
          </label>
          <button className="w-full rounded-xl bg-sky-500 px-4 py-3 font-semibold text-white transition hover:bg-sky-400">Create workspace account</button>
        </form>
        <p className="mt-7 text-center text-sm text-slate-400">Already registered? <Link href="/workspace/sign-in" className="font-semibold text-sky-300 hover:text-sky-200">Sign in</Link></p>
      </div>
      <p className="mt-6 text-center text-xs leading-5 text-slate-500">Organization setup and team permissions will be completed in a later onboarding step.</p>
    </section>
  );
}
