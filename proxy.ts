import type { NextRequest } from "next/server";
import { updateSaasSession } from "@/lib/supabase/saas-proxy";

export async function proxy(request: NextRequest) {
  return updateSaasSession(request);
}

export const config = {
  matcher: ["/workspace/:path*", "/auth/callback"],
};
