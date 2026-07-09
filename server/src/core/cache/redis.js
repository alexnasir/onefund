const Redis = require('ioredis');
const env = require('../config/env');
const logger = require('../logger');

let client = null;

// Upstash port 10560 = plain TCP (no TLS)
// Upstash port 6380  = TLS
const TLS_PORTS = [6380, 6379];

function getRedisClient() {
  if (!client) {
    const useTls = TLS_PORTS.includes(env.redis.port) &&
                   env.redis.host !== 'localhost' &&
                   env.redis.host !== '127.0.0.1';

    client = new Redis({
      host: env.redis.host,
      port: env.redis.port,
      password: env.redis.password || undefined,
      ...(useTls && {
        tls: { servername: env.redis.host, rejectUnauthorized: false },
      }),
      lazyConnect: true,
      retryStrategy: (times) => Math.min(times * 50, 2000),
      reconnectOnError: (err) => {
        const targetErrors = ['READONLY', 'ECONNRESET'];
        return targetErrors.some((e) => err.message.includes(e));
      },
    });

    client.on('connect', () => logger.info('Redis connected'));
    client.on('error', (err) => logger.warn('Redis error (non-fatal)', { error: err.message }));
  }
  return client;
}

const cache = {
  async get(key) {
    try {
      const val = await getRedisClient().get(key);
      return val ? JSON.parse(val) : null;
    } catch {
      return null;
    }
  },

  async set(key, value, ttlSeconds = env.redis.ttl) {
    try {
      await getRedisClient().set(key, JSON.stringify(value), 'EX', ttlSeconds);
    } catch {
      // cache failure is non-fatal
    }
  },

  async del(key) {
    try {
      await getRedisClient().del(key);
    } catch {
      // non-fatal
    }
  },

  async delPattern(pattern) {
    try {
      const keys = await getRedisClient().keys(pattern);
      if (keys.length) await getRedisClient().del(...keys);
    } catch {
      // non-fatal
    }
  },
};

module.exports = cache;
