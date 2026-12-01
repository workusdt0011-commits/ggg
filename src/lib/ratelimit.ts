import { redis } from "./redis";

export async function limit(key: string, max: number, windowSec: number) {
  const k = "rl:" + key;
  const n = await redis.incr(k);
  if (n === 1) await redis.expire(k, windowSec);
  return { ok: n <= max, remaining: Math.max(0, max - n) };
}

export async function withLock<T>(key: string, ttl: number, fn: () => Promise<T>) {
  const ok = await redis.set("lock:" + key, "1", { nx: true, ex: ttl });
  if (!ok) return null;
  try {
    return await fn();
  } finally {
    await redis.del("lock:" + key);
  }
}
