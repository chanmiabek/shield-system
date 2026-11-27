import { Redis } from '@upstash/redis';
import { Ratelimit } from '@upstash/ratelimit';
type Bucket = { count: number; resetAt: number };
const buckets = new Map<string, Bucket>();
const distributed = new Map<string, Ratelimit>();
export async function rateLimit(
  key: string,
  limit = 12,
  windowMs = 10 * 60 * 1000,
) {
  const url = process.env.UPSTASH_REDIS_REST_URL,
    token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (url && token) {
    const redis = new Redis({ url, token });
    const duration =
      `${Math.max(1, Math.ceil(windowMs / 1000))} s` as `${number} s`;
    let limiter = distributed.get(`${limit}:${windowMs}`);
    if (!limiter) {
      limiter = new Ratelimit({
        redis,
        limiter: Ratelimit.slidingWindow(limit, duration),
        prefix: 'shield:ratelimit',
      });
      distributed.set(`${limit}:${windowMs}`, limiter);
    }
    const result = await limiter.limit(key);
    return {
      allowed: result.success,
      remaining: result.remaining,
      resetAt: result.reset,
    };
  }
  if (process.env.NODE_ENV === 'production')
    return { allowed: false, remaining: 0, resetAt: Date.now() + 60000 };
  const now = Date.now(),
    current = buckets.get(key);
  if (!current || current.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, remaining: limit - 1 };
  }
  if (current.count >= limit)
    return { allowed: false, remaining: 0, resetAt: current.resetAt };
  current.count++;
  return { allowed: true, remaining: limit - current.count };
}
