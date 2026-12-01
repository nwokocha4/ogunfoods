// TEMPORARY TEST-ONLY LOGIN. Remove this entire route before going live.
// Supabase's test OTP entry is not being honoured in this project, so this
// route lets the configured test number sign in with the displayed test
// code. It uses a password deliberately set on that one test user only.
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

const TEST_PHONE = "+2348153103201";
const TEST_CODE = "123456";
const TEST_PASSWORD = "TEMP-TEST-ONLY-123456";

export async function POST(request: Request) {
  let body: { phone?: unknown; code?: unknown };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return NextResponse.json({ error: "Invalid body." }, { status: 400 });
  }

  if (body.phone !== TEST_PHONE || body.code !== TEST_CODE) {
    return NextResponse.json({ error: "Not allowed." }, { status: 403 });
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({
    phone: TEST_PHONE,
    password: TEST_PASSWORD,
  });

  if (error) {
    console.error("Temporary test login failed:", error);
    return NextResponse.json({ error: "Could not sign in." }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
