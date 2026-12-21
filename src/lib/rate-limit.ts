type Bucket = {
  timestamps: number[];
};

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const MAX_TRACKED_KEYS = 5000;

const buckets = new Map<string, Bucket>();

export type RateLimitResult = {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
};

/**
 * Small in-memory fixed-window limiter.
 * Good enough to stop casual abuse on a personal site; for multi-region
 * serverless deployments swap in a durable store such as Upstash Redis.
 */
export function checkRateLimit(key: string, now = Date.now()): RateLimitResult {
  if (buckets.size > MAX_TRACKED_KEYS) {
    for (const [bucketKey, bucket] of buckets) {
      if (bucket.timestamps.every((time) => now - time > WINDOW_MS)) {
        buckets.delete(bucketKey);
      }
    }
  }

  const bucket = buckets.get(key) ?? { timestamps: [] };
  bucket.timestamps = bucket.timestamps.filter((time) => now - time < WINDOW_MS);

  if (bucket.timestamps.length >= MAX_REQUESTS) {
    const oldest = bucket.timestamps[0];
    const retryAfterSeconds = Math.max(1, Math.ceil((oldest + WINDOW_MS - now) / 1000));
    buckets.set(key, bucket);
    return { allowed: false, remaining: 0, retryAfterSeconds };
  }

  bucket.timestamps.push(now);
  buckets.set(key, bucket);

  return {
    allowed: true,
    remaining: Math.max(0, MAX_REQUESTS - bucket.timestamps.length),
    retryAfterSeconds: 0,
  };
}
