import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { verifyTurnstile } from "@/lib/turnstile";
import { limit } from "@/lib/ratelimit";

const schema = z.object({ channelUrl: z.string().min(5), turnstileToken: z.string() });

function parseHandle(url: string) {
  const m = url.match(/youtube\.com\/@([\w.\-]+)/i) || url.match(/youtube\.com\/channel\/(UC[\w-]+)/i);
  if (!m) throw new Error("Paste a full youtube.com channel or @handle link.");
  return m[0].includes("/channel/") ? { id: m[1] } : { handle: m[1] };
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] ?? "0.0.0.0";
  if (!(await limit("vc:" + ip, 8, 60)).ok) {
    return NextResponse.json({ error: "Too many attempts." }, { status: 429 });
  }

  const parsed = schema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: "Missing fields." }, { status: 400 });

  /*
  if (!(await verifyTurnstile(parsed.data.turnstileToken, ip))) {
    return NextResponse.json({ error: "Captcha failed, retry." }, { status: 400 });
  }
  */

  try {
    const q = parseHandle(parsed.data.channelUrl);
    const u = new URL("https://www.googleapis.com/youtube/v3/channels");
    u.searchParams.set("part", "snippet,statistics");
    u.searchParams.set("key", process.env.YOUTUBE_API_KEY!);
    if ("id" in q) u.searchParams.set("id", q.id);
    else u.searchParams.set("forHandle", q.handle);

    const r = await fetch(u, { cache: "no-store" });
    const j = await r.json();
    const item = j.items?.[0];
    if (!item) return NextResponse.json({ error: "Channel not found." }, { status: 404 });

    const subs = Number(item.statistics.subscriberCount ?? 0);
    if (subs < 5000) {
      return NextResponse.json(
        { error: "Only " + subs.toLocaleString() + " subscribers — 5,000 required." },
        { status: 400 }
      );
    }

    return NextResponse.json({
      channel: {
        channelId: item.id,
        channelName: item.snippet.title,
        subscriberCount: subs,
        videoCount: Number(item.statistics.videoCount ?? 0),
        createdYear: item.snippet.publishedAt ? new Date(item.snippet.publishedAt).getFullYear() : undefined,
        country: item.snippet.country,
        thumbnail: item.snippet.thumbnails?.default?.url
      }
    });
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 400 });
  }
}
