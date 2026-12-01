import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { decrypt } from "@/lib/crypto";

export async function POST(req: NextRequest) {
  if (!(await auth())) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  try {
    const { token } = await req.json();
    if (!token) return NextResponse.json({ error: "no token" }, { status: 400 });

    const decrypted = decrypt(token);
    return NextResponse.json({ decrypted });
  } catch (e) {
    return NextResponse.json({ error: "decryption failed" }, { status: 500 });
  }
}
