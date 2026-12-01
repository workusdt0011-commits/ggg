import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { verifyTurnstile } from "@/lib/turnstile";
import { limit } from "@/lib/ratelimit";
import { getSetting } from "@/lib/settings";

const schema = z.object({
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  channelId: z.string().min(3),
  channelName: z.string(),
  channelUrl: z.string(),
  subscriberCount: z.number().int(),
  videoCount: z.number().int(),
  channelCreatedYear: z.number().int().optional(),
  channelCountry: z.string().optional(),
  thumbnail: z.string().optional(),
  country: z.string().length(2),
  addressLine1: z.string().min(3),
  addressLine2: z.string().optional(),
  email: z.string().email(),
  phoneCode: z.string(),
  phone: z.string().min(4),
  turnstileToken: z.string(),
  utm: z.record(z.string()).optional()
});

export async function POST(req: NextRequest) {
  if ((await getSetting("FUNNEL_PAUSED")) === "1") {
    return NextResponse.json({ error: "Applications are paused, try again shortly." }, { status: 503 });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] ?? "0.0.0.0";
  if (!(await limit("ap:" + ip, 5, 300)).ok) {
    return NextResponse.json({ error: "Too many applications." }, { status: 429 });
  }

  const p = schema.safeParse(await req.json());
  if (!p.success) return NextResponse.json({ error: "Check your details." }, { status: 400 });
  const d = p.data;

  /* 
  if (!(await verifyTurnstile(d.turnstileToken, ip))) {
    return NextResponse.json({ error: "Captcha failed." }, { status: 400 });
  }
  */

  const existing = await db.application.findFirst({
    where: { email: d.email }
  });
  if (existing) return NextResponse.json({ id: existing.id, deduped: true });

  const app = await db.application.create({
    data: {
      firstName: d.firstName,
      lastName: d.lastName,
      channelId: d.channelId,
      channelName: d.channelName,
      channelUrl: d.channelUrl,
      subscriberCount: d.subscriberCount,
      videoCount: d.videoCount,
      channelCreatedYear: d.channelCreatedYear,
      channelCountry: d.channelCountry,
      thumbnail: d.thumbnail,
      ip,
      userAgent: req.headers.get("user-agent") ?? "",
      referrer: req.headers.get("referer") ?? "",
      utm: d.utm ?? {},
      shippingCountry: d.country,
      addressLine1: d.addressLine1,
      addressLine2: d.addressLine2,
      email: d.email,
      phone: d.phoneCode + " " + d.phone,
      orderNumber: "SH-" + Date.now().toString(36).toUpperCase(),
      events: { create: { type: "applied" } }
    }
  });

  const res = NextResponse.json({ id: app.id });
  res.cookies.set("vid", app.id, { 
    domain: ".shure-creators.com", // Ensure it's shared with the proxy subdomain
    path: "/", 
    maxAge: 31536000 
  });
  return res;
}
