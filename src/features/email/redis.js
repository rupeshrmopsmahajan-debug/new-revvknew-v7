import IORedis from 'ioredis';

// BullMQ requires maxRetriesPerRequest: null
export const createRedisConnection = () =>
  new IORedis(process.env.REDIS_URL || 'redis://127.0.0.1:6379', {
    maxRetriesPerRequest: null,
  });
