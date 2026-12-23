import type { NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

export function middleware(request: NextRequest) {
  return updateSession(request);
}

// Only the admin area runs through middleware; public pages stay static.
export const config = { matcher: ["/admin/:path*"] };
