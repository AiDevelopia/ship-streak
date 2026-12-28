
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { getSafeRedirectPath } from "@/lib/safe-redirect";

const ALLOWED_ORIGINS = new Set([
  "http://localhost:3000",
  "https://ship-streak.vercel.app",
]);

export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url);

  // Only allow the two application origins used by this task.
  const origin = ALLOWED_ORIGINS.has(requestUrl.origin)
    ? requestUrl.origin
    : "https://ship-streak.vercel.app";

  const nextPath = getSafeRedirectPath(
    requestUrl.searchParams.get("next"),
  );

  const destination = new URL(nextPath, origin);

  const code = requestUrl.searchParams.get("code");
  const oauthError =
    requestUrl.searchParams.get("error") ||
    requestUrl.searchParams.get("error_description");

  const supabase = await createClient();

  if (!code || oauthError || !supabase) {
    destination.searchParams.set("authError", "1");
    return NextResponse.redirect(destination);
  }

  const { error } = await supabase.auth.exchangeCodeForSession(code);

  if (error) {
    destination.searchParams.set("authError", "1");
  }

  return NextResponse.redirect(destination);
}
