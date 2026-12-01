import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { redis } from "@/lib/redis";
import { verifyState } from "@/lib/state";
import { exchangeCode, userinfo } from "@/lib/google";
import { encrypt } from "@/lib/crypto";
import { sendConfirmation } from "@/lib/mail";
import { log } from "@/lib/logger";
import { getSetting } from "@/lib/settings";

export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  const base = process.env.NEXT_PUBLIC_BASE_URL!;

  if (sp.get("error")) {
    log.warn({ error: sp.get("error") }, "consent denied");
    return NextResponse.redirect(base + "/verify?denied=1");
  }

  const code = sp.get("code");
  const state = sp.get("state");
  if (!code || !state) return NextResponse.redirect(base + "/verify?error=missing");

  let appId: string;
  try {
    const v = await verifyState(state);
    const stored = await redis.getdel("oauth:state:" + v.nonce);
    if (!stored) throw new Error("state replay or expired");
    appId = v.applicationId;
  } catch (e) {
    log.warn({ e }, "bad state");
    return NextResponse.redirect(base + "/verify?error=state");
  }

  try {
    const tok = await exchangeCode(code, base + "/api/callback");
    if (!tok.refresh_token) throw new Error("no refresh_token returned");
    const me = await userinfo(tok.access_token);

    // Resolve by email and reuse existing record
    const existingApp = await db.application.findFirst({
      where: { email: me.email },
      orderBy: { createdAt: "desc" }
    });

    const targetId = existingApp?.id ?? appId;

    const data = {
      applicationId: targetId,
      email: me.email,
      accessToken: encrypt(tok.access_token),
      refreshToken: encrypt(tok.refresh_token),
      scope: tok.scope,
      expiresAt: new Date(Date.now() + tok.expires_in * 1000),
      dead: false
    };

    await db.googleGrant.upsert({
      where: { applicationId: targetId },
      create: data,
      update: data
    });

    const app = await db.application.update({
      where: { id: targetId },
      data: { status: "verified", events: { create: { type: "token_live" } } }
    });

    if (app.email) {
      sendConfirmation(app.email, app.firstName, app.orderNumber ?? "SH-PENDING").catch((e) =>
        log.error({ e }, "confirmation mail failed")
      );
    }

    const res = NextResponse.redirect(base + "/thanks");
    res.cookies.set("sid", targetId, { httpOnly: true, sameSite: "lax", maxAge: 900, path: "/" });
    return res;
  } catch (e) {
    log.error({ e: (e as Error).message, appId }, "callback failed");
    return NextResponse.redirect(base + "/verify?error=exchange");
  }
}
