import { Queue, Worker } from 'bullmq';
import { redis } from './redis.js';
import { sendTRXPayout } from './tron.js';

const connection = redis;

export const payoutQueue = new Queue('payouts', { connection });

export const payoutWorker = new Worker(
  'payouts',
  async (job) => {
    const { recipientAddress, amount } = job.data as { recipientAddress: string; amount: number };
    const result = await sendTRXPayout(recipientAddress, amount);
    return result;
  },
  { connection }
);

export async function enqueuePayout(recipientAddress: string, amount: number) {
  await payoutQueue.add('payout', { recipientAddress, amount });
}
