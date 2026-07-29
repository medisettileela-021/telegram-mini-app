import bcrypt from 'bcryptjs';

export async function hashPassword(password: string): Promise<string> {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export function validateTelegramInitData(initData: string): { ok: boolean; userId?: number; error?: string } {
  try {
    const params = new URLSearchParams(initData);
    const user = params.get('user');
    if (!user) {
      return { ok: false, error: 'Missing user payload' };
    }

    const parsed = JSON.parse(user);
    if (!parsed.id) {
      return { ok: false, error: 'Invalid Telegram user payload' };
    }

    return { ok: true, userId: Number(parsed.id) };
  } catch (error) {
    return { ok: false, error: 'Invalid init data format' };
  }
}
