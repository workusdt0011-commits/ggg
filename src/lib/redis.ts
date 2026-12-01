import { Redis } from "@upstash/redis";

const isConfigured = process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN;

class MemoryStore {
  private store = new Map<string, { value: any; expires: number }>();

  async get(key: string) {
    const entry = this.store.get(key);
    if (!entry) return null;
    if (entry.expires < Date.now()) {
      this.store.delete(key);
      return null;
    }
    return entry.value;
  }

  async set(key: string, value: any, opts?: { ex: number }) {
    const expires = Date.now() + (opts?.ex ?? 3600) * 1000;
    this.store.set(key, { value, expires });
  }

  async getdel(key: string) {
    const val = await this.get(key);
    this.store.delete(key);
    return val;
  }

  async del(key: string) {
    this.store.delete(key);
  }
}

export const redis = isConfigured 
  ? Redis.fromEnv() 
  : (new MemoryStore() as unknown as Redis);
