import Link from "next/link";
import { AuthForm } from "../auth-form";
import { signInAction } from "../actions";

const errors: Record<string, string> = {
  missing_fields: "Enter your email and password.",
  sign_in_failed: "We could not sign you in. Check your details and try again.",
  auth_callback: "Your sign-in link could not be verified. Request a new confirmation email.",
};

export default async function WorkspaceLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; message?: string }>;
}) {
  const params = await searchParams;
  const error = params.error ? errors[params.error] : undefined;
  const message =
    params.message === "check_email"
      ? "Check your inbox for the confirmation link before signing in."
      : params.message === "signed_out"
        ? "You have been signed out."
        : undefined;

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#070b12] px-5 py-12 text-white">
      <div className="w-full max-w-md">
        <Link href="/ai" className="inline-flex items-center gap-2 text-sm font-bold tracking-tight">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-400 text-lg font-black text-slate-950">S</span>
          SlateLane <span className="text-sky-400">AI</span>
        </Link>
        <section className="mt-8 rounded-3xl border border-white/10 bg-[#0c1522] p-7 shadow-2xl sm:p-9">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-400">Customer workspace</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight">Welcome back</h1>
          <p className="mt-3 text-sm leading-6 text-slate-400">Sign in to access your SlateLane AI workspace.</p>
          {error && <p role="alert" className="mt-5 rounded-xl border border-rose-400/20 bg-rose-400/10 p-3 text-sm text-rose-200">{error}</p>}
          {message && <p role="status" className="mt-5 rounded-xl border border-emerald-400/20 bg-emerald-400/10 p-3 text-sm text-emerald-200">{message}</p>}
          <AuthForm action={signInAction} mode="login" />
          <p className="mt-7 text-center text-sm text-slate-500">
            New to SlateLane AI?{" "}
            <Link href="/workspace/signup" className="font-semibold text-sky-300 hover:text-sky-200">Create an account</Link>
          </p>
        </section>
        <p className="mt-6 text-center text-xs text-slate-600">Authentication is in staged rollout. Customer workspace features are being built.</p>
      </div>
    </main>
  );
}
