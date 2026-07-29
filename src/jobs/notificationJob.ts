export async function sendNotificationJob(to: string, message: string): Promise<{ ok: boolean; message: string }> {
  await Promise.resolve();
  return { ok: true, message: `Notification queued for ${to}: ${message}` };
}
