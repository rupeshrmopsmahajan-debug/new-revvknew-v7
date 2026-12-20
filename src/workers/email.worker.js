import { Worker } from 'bullmq';
import { createRedisConnection } from '../features/email/redis.js';
import { QUEUE_NAME } from '../features/email/constants.js';
import { transporter } from '../features/email/transporter.js';
import { resolveIpLocation } from '../features/email/geo.js';
import { templates } from '../features/email/templates.js';
const worker = new Worker(
  QUEUE_NAME,
  async (job) => {
    const { templateType, payload } = job.data;

    const buildTemplate = templates[templateType];
    if (!buildTemplate) throw new Error(`Unknown template: ${templateType}`);

    payload.ipAddress = payload.ipAddress || 'Not Tracked';
    payload.resolvedLocation = await resolveIpLocation(payload.ipAddress);

    const { subject, text, html } = buildTemplate(payload);

    await transporter.sendMail({
      from: `"Website Alert" <${process.env.GMAIL_USER}>`,
      to: process.env.SALES_TEAM_EMAIL,
      replyTo: payload.email || payload.workEmail || undefined,
      subject,
      text,
      html,
    });
  },
  {
    connection: createRedisConnection(),
    concurrency: 3,
    limiter: { max: 5, duration: 1000 },
  },
);

worker.on('completed', (job) => console.log(`✅ Email job ${job.id} sent`));
worker.on('failed', (job, err) => console.error(`❌ Email job ${job?.id} failed:`, err.message));

const shutdown = async () => {
  await worker.close();
  process.exit(0);
};
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

console.log('Email worker started');
