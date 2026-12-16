import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function updateSaasSession(request: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) {
    console.error("SlateLane AI auth is not configured: missing Supabase public environment variables.");
    return new NextResponse("Authentication is temporarily unavailable.", { status: 503 });
  }

  let response = NextResponse.next({ request });

  const supabase = createServerClient(url, key, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet, headers) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => {
          response.cookies.set(name, value, options);
        });
        Object.entries(headers).forEach(([name, value]) => {
          response.headers.set(name, value);
        });
      },
    },
  });

  // getClaims validates the signed JWT. Do not use getSession() as an
  // authorization check in server-side code.
  const { data, error } = await supabase.auth.getClaims();
  const claims = error ? null : data?.claims ?? null;
  const pathname = request.nextUrl.pathname;
  const isWorkspace = pathname.startsWith("/workspace");
  const isAuthScreen =
    pathname === "/workspace/login" || pathname === "/workspace/signup";

  if (isWorkspace && !claims && !isAuthScreen) {
    const destination = request.nextUrl.clone();
    destination.pathname = "/workspace/login";
    destination.searchParams.set("next", pathname);
    return NextResponse.redirect(destination);
  }

  if (isAuthScreen && claims) {
    const destination = request.nextUrl.clone();
    destination.pathname = "/workspace";
    destination.search = "";
    return NextResponse.redirect(destination);
  }

  return response;
}
