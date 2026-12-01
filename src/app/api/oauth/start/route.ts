import { NextRequest, NextResponse } from "next/server";
import crypto from "node:crypto";
import { db } from "@/lib/db";
import { redis } from "@/lib/redis";
import { signState } from "@/lib/state";
import { authUrl } from "@/lib/google";
import { getSetting } from "@/lib/settings";

export async function GET(req: NextRequest) {
  const appId = req.nextUrl.searchParams.get("app");
  if (!appId) return NextResponse.redirect(new URL("/apply", req.url));

  const app = await db.application.findUnique({ where: { id: appId } });
  if (!app) return NextResponse.redirect(new URL("/apply", req.url));

  const nonce = crypto.randomUUID();
  await redis.set("oauth:state:" + nonce, appId, { ex: 600 });

  const clientId = (await getSetting("GOOGLE_CLIENT_ID")) ?? process.env.GOOGLE_CLIENT_ID!;
  const base = process.env.NEXT_PUBLIC_BASE_URL!;
  const state = await signState(appId, nonce);

  await db.event.create({ data: { applicationId: appId, type: "oauth_start" } });
  return NextResponse.redirect(authUrl(clientId, base + "/api/callback", state));
}
