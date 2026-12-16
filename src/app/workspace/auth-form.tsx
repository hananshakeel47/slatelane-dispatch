"use client";

import { useFormStatus } from "react-dom";

function SubmitButton({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="flex w-full items-center justify-center rounded-xl bg-sky-400 px-5 py-3.5 text-sm font-bold text-slate-950 transition hover:bg-sky-300 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {pending ? "Please wait…" : label}
    </button>
  );
}

export function AuthForm({
  action,
  mode,
}: {
  action: (formData: FormData) => void | Promise<void>;
  mode: "login" | "signup";
}) {
  const isSignup = mode === "signup";

  return (
    <form action={action} className="mt-8 space-y-5">
      {isSignup && (
        <div className="space-y-2">
          <label htmlFor="full_name" className="text-xs font-semibold text-slate-300">Your name</label>
          <input
            id="full_name"
            name="full_name"
            autoComplete="name"
            maxLength={100}
            className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-sky-400/60"
            placeholder="Full name"
          />
        </div>
      )}
      <div className="space-y-2">
        <label htmlFor="email" className="text-xs font-semibold text-slate-300">Business email</label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={254}
          className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-sky-400/60"
          placeholder="you@company.com"
        />
      </div>
      <div className="space-y-2">
        <label htmlFor="password" className="text-xs font-semibold text-slate-300">Password</label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete={isSignup ? "new-password" : "current-password"}
          required
          minLength={isSignup ? 12 : 1}
          maxLength={128}
          className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-sky-400/60"
          placeholder={isSignup ? "At least 12 characters" : "Your password"}
        />
      </div>
      {isSignup && (
        <p className="text-[11px] leading-5 text-slate-500">
          Use at least 12 characters. You may need to confirm your email before signing in.
        </p>
      )}
      <SubmitButton label={isSignup ? "Create account" : "Sign in"} />
    </form>
  );
}
