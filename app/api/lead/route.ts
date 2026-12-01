import { NextResponse } from "next/server";
import { leadSchema } from "@/content/lead";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors = Object.fromEntries(parsed.error.issues.map((i) => [String(i.path[0]), i.message]));
    return NextResponse.json({ ok: false, fieldErrors }, { status: 422 });
  }

  const { website, ...lead } = parsed.data;
  if (website) {
    return NextResponse.json({ ok: true });
  }

  // TODO: forward to email / CRM once the destination is chosen.
  console.info("[lead]", { ...lead, receivedAt: new Date().toISOString() });

  return NextResponse.json({ ok: true });
}
