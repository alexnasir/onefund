const Redis = require('ioredis');
const env = require('../config/env');
const logger = require('../logger');

let client = null;

function getRedisClient() {
  if (!client) {
    client = new Redis({
      host: env.redis.host,
      port: env.redis.port,
      password: env.redis.password || undefined,
      // Upstash (and most cloud Redis providers) require TLS
      tls: env.redis.host !== 'localhost' ? {} : undefined,
      lazyConnect: true,
      retryStrategy: (times) => Math.min(times * 50, 2000),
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
