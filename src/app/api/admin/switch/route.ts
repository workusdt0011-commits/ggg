import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { getSetting, setSetting } from "@/lib/settings";

export async function GET() {
  return NextResponse.json({ paused: (await getSetting("FUNNEL_PAUSED")) === "1" });
}

export async function POST(req: NextRequest) {
  if (!(await auth())) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const { paused } = await req.json();
  await setSetting("FUNNEL_PAUSED", paused ? "1" : "0");
  return NextResponse.json({ paused: !!paused });
}
