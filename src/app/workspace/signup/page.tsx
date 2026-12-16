import Link from "next/link";
import { AuthForm } from "../auth-form";
import { signUpAction } from "../actions";

export default async function WorkspaceSignupPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const params = await searchParams;
  const error =
    params.error === "invalid_details"
      ? "Enter a valid email and a password with at least 12 characters."
      : params.error === "sign_up_failed"
        ? "We could not create your account. Check the details or try signing in."
        : undefined;

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#070b12] px-5 py-12 text-white">
      <div className="w-full max-w-md">
        <Link href="/ai" className="inline-flex items-center gap-2 text-sm font-bold tracking-tight">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-400 text-lg font-black text-slate-950">S</span>
          SlateLane <span className="text-sky-400">AI</span>
        </Link>
        <section className="mt-8 rounded-3xl border border-white/10 bg-[#0c1522] p-7 shadow-2xl sm:p-9">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-400">Early access account</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight">Create your account</h1>
          <p className="mt-3 text-sm leading-6 text-slate-400">Set up your sign-in. Organization onboarding and customer data workspaces are the next implementation step.</p>
          {error && <p role="alert" className="mt-5 rounded-xl border border-rose-400/20 bg-rose-400/10 p-3 text-sm text-rose-200">{error}</p>}
          <AuthForm action={signUpAction} mode="signup" />
          <p className="mt-7 text-center text-sm text-slate-500">
            Already registered?{" "}
            <Link href="/workspace/login" className="font-semibold text-sky-300 hover:text-sky-200">Sign in</Link>
          </p>
        </section>
        <p className="mt-6 text-center text-xs text-slate-600">By creating an account, you agree to use the service lawfully and responsibly.</p>
      </div>
    </main>
  );
}
