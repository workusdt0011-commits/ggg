import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { setSetting } from "@/lib/settings";

const ALLOWED = ["GOOGLE_CLIENT_ID", "GOOGLE_CLIENT_SECRET", "MAIL_FROM", "TURNSTILE_SITE_KEY"];

export async function GET() {
  if (!(await auth())) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const rows = await db.setting.findMany({ where: { key: { in: ALLOWED } } });
  return NextResponse.json(Object.fromEntries(rows.map((r) => [r.key, r.value])));
}

export async function POST(req: NextRequest) {
  if (!(await auth())) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const b = await req.json();
  for (const k of ALLOWED) if (typeof b[k] === "string") await setSetting(k, b[k]);
  return NextResponse.json({ ok: true });
}
