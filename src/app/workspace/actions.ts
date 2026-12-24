"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { createSupabaseSsrClient } from "@/lib/supabase/ssr-client";

function readField(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

export async function signInAction(formData: FormData) {
  const email = readField(formData, "email").toLowerCase();
  const password = readField(formData, "password");

  if (!email || !password) {
    redirect("/workspace/sign-in?error=missing-fields");
  }

  let supabase;
  try {
    supabase = await createSupabaseSsrClient();
  } catch {
    redirect("/workspace/sign-in?error=auth-not-configured");
  }

  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    redirect("/workspace/sign-in?error=invalid-credentials");
  }

  revalidatePath("/", "layout");
  redirect("/workspace");
}

export async function signUpAction(formData: FormData) {
  const name = readField(formData, "name");
  const email = readField(formData, "email").toLowerCase();
  const password = readField(formData, "password");

  if (!name || !email || password.length < 10) {
    redirect("/workspace/sign-up?error=invalid-input");
  }

  let supabase;
  try {
    supabase = await createSupabaseSsrClient();
  } catch {
    redirect("/workspace/sign-up?error=auth-not-configured");
  }

  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host");
  const protocol = requestHeaders.get("x-forwarded-proto") ?? "https";
  const siteUrl = host
    ? `${protocol}://${host}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000";

  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { full_name: name },
      emailRedirectTo: `${siteUrl}/auth/callback`,
    },
  });

  if (error) {
    redirect("/workspace/sign-up?error=signup-failed");
  }

  redirect("/workspace/sign-in?message=check-email");
}

export async function signOutAction() {
  const supabase = await createSupabaseSsrClient();
  await supabase.auth.signOut();
  revalidatePath("/", "layout");
  redirect("/workspace/sign-in");
}
