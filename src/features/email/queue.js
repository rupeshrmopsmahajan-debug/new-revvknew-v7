import { Queue } from 'bullmq';
import { createRedisConnection } from './redis.js';
import { QUEUE_NAME } from './constants.js';

// Reuse one Queue across hot reloads in dev
const g = globalThis;

export const emailQueue =
  g.__emailQueue ??
  new Queue(QUEUE_NAME, {
    connection: createRedisConnection(),
    defaultJobOptions: {
      attempts: 3,
      backoff: { type: 'exponential', delay: 5000 },
      removeOnComplete: { count: 1000 },
      removeOnFail: { count: 5000 },
    },
  });

if (process.env.NODE_ENV !== 'production') g.__emailQueue = emailQueue;

export const enqueueEmail = (templateType, payload) =>
  emailQueue.add(templateType, { templateType, payload });
