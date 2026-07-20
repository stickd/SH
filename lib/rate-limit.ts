import { Redis } from "@upstash/redis";

type RateLimitResult = { allowed: boolean; configured: boolean };
const MAX_REQUESTS = 5;
const WINDOW_SECONDS = 15 * 60;

export async function checkRateLimit(identifier: string): Promise<RateLimitResult> {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return { allowed: true, configured: false };
  const redis = new Redis({ url, token });
  const key = `contact-rate-limit:${identifier}`;
  const count = await redis.incr(key);
  if (count === 1) await redis.expire(key, WINDOW_SECONDS);
  return { allowed: count <= MAX_REQUESTS, configured: true };
}
