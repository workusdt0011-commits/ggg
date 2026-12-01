import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { refreshGrant } from "@/lib/google";
import { withLock } from "@/lib/ratelimit";
import { log } from "@/lib/logger";

export const maxDuration = 60;

export async function GET(req: NextRequest) {
  const isVercelCron = req.headers.get("x-vercel-cron") !== null;
  if (!isVercelCron && req.headers.get("authorization") !== "Bearer " + process.env.CRON_SECRET) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const due = await db.googleGrant.findMany({
    where: { dead: false, expiresAt: { lt: new Date(Date.now() + 10 * 60_000) } },
    select: { id: true },
    take: 200
  });

  let refreshed = 0;
  await Promise.all(
    due.map((g) =>
      withLock("refresh:" + g.id, 60, async () => {
        await refreshGrant(g.id);
        refreshed++;
      })
    )
  );

  log.info({ due: due.length, refreshed }, "refresh sweep");
  return NextResponse.json({ due: due.length, refreshed });
}
