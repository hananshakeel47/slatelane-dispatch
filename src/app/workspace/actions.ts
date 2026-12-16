"use server";

import { redirect } from "next/navigation";
import { createSaasServerClient } from "@/lib/supabase/saas-server";

function readField(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

export async function signInAction(formData: FormData) {
  const email = readField(formData, "email").toLowerCase();
  const password = readField(formData, "password");

  if (!email || !password) {
    redirect("/workspace/login?error=missing_fields");
  }

  const supabase = await createSaasServerClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    redirect("/workspace/login?error=sign_in_failed");
  }

  redirect("/workspace");
}

export async function signUpAction(formData: FormData) {
  const email = readField(formData, "email").toLowerCase();
  const password = readField(formData, "password");
  const fullName = readField(formData, "full_name");

  if (!email || !password || password.length < 12) {
    redirect("/workspace/signup?error=invalid_details");
  }

  const supabase = await createSaasServerClient();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.slatelanedispatch.com";

  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { full_name: fullName },
      emailRedirectTo: new URL("/auth/callback?next=%2Fworkspace", siteUrl).toString(),
    },
  });

  if (error) {
    redirect("/workspace/signup?error=sign_up_failed");
  }

  redirect("/workspace/login?message=check_email");
}

export async function signOutAction() {
  const supabase = await createSaasServerClient();
  await supabase.auth.signOut();
  redirect("/workspace/login?message=signed_out");
}
