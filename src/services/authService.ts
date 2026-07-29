import bcrypt from 'bcryptjs';
import { createHash, createHmac } from 'node:crypto';
import { validateTelegramInitData } from '../auth.js';
import { db } from '../database/sqlite.js';
import { AppError } from '../utils/errors.js';

export interface AuthUser {
  id: number;
  telegramId: number;
  username?: string;
  firstName?: string;
  lastName?: string;
  passwordHash: string;
  walletAddress: string;
  createdAt: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

interface AuthStoreRecord {
  users: AuthUser[];
  refreshTokens: Array<{ token: string; userId: number; createdAt: string }>;
}

export interface AuthResult {
  user: AuthUser;
  tokens: AuthTokens;
}

export class AuthService {
  async register(password: string, telegramId?: number, profile?: { username?: string; firstName?: string; lastName?: string }): Promise<AuthResult> {
    if (!password) {
      throw new AppError('Password is required', 400);
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const walletAddress = `T${Math.random().toString(36).slice(2, 12).toUpperCase()}`;
    const createdAt = new Date().toISOString();

    const insert = db.prepare(`
      INSERT INTO users (telegramId, username, firstName, lastName, passwordHash, walletAddress, createdAt)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);
    const result = insert.run(telegramId ?? null, profile?.username ?? null, profile?.firstName ?? null, profile?.lastName ?? null, passwordHash, walletAddress, createdAt);
    const user: AuthUser = {
      id: Number(result.lastInsertRowid),
      telegramId: telegramId ?? Number(result.lastInsertRowid),
      username: profile?.username,
      firstName: profile?.firstName,
      lastName: profile?.lastName,
      passwordHash,
      walletAddress,
      createdAt
    };

    const tokens = this.issueTokens(user);
    return { user, tokens };
  }

  async login(password: string, telegramId?: number): Promise<{ user: AuthUser; tokens: AuthTokens }> {
    if (!password) {
      throw new AppError('Password is required', 400);
    }

    const userRow = db.prepare('SELECT * FROM users WHERE telegramId = ? OR id = ?').get(telegramId, telegramId) as AuthUser | undefined;
    if (!userRow) {
      throw new AppError('User not found', 404);
    }

    const valid = await bcrypt.compare(password, userRow.passwordHash);
    if (!valid) {
      throw new AppError('Invalid password', 401);
    }

    const tokens = this.issueTokens(userRow);
    return { user: userRow, tokens };
  }

  async refresh(refreshToken: string): Promise<AuthTokens> {
    const entry = db.prepare('SELECT * FROM refresh_tokens WHERE token = ?').get(refreshToken) as { token: string; userId: number } | undefined;
    if (!entry) {
      throw new AppError('Refresh token is invalid', 401);
    }

    const user = this.getUserById(entry.userId);
    if (!user) {
      throw new AppError('User not found', 404);
    }

    const tokens = this.issueTokens(user);
    return tokens;
  }

  getUserById(userId: number): AuthUser | undefined {
    return db.prepare('SELECT * FROM users WHERE id = ?').get(userId) as AuthUser | undefined;
  }

  verifyToken(token: string): { sub: string; role?: string; type?: string } {
    const parts = token.split('.');
    if (parts.length !== 3) {
      throw new AppError('Invalid token format', 401);
    }

    const [, payloadBase64] = parts;
    const payload = JSON.parse(Buffer.from(payloadBase64, 'base64url').toString('utf8')) as { sub?: string; role?: string; type?: string };
    if (!payload.sub) {
      throw new AppError('Invalid token payload', 401);
    }

    return { sub: payload.sub, role: payload.role, type: payload.type };
  }

  validateTelegramInitData(initData: string): { ok: boolean; userId?: number; error?: string } {
    const fallback = validateTelegramInitData(initData);
    if (!fallback.ok) {
      return fallback;
    }

    const params = new URLSearchParams(initData);
    const hash = params.get('hash');
    if (!hash) {
      return { ok: false, error: 'Missing Telegram hash' };
    }

    const secretKey = createHmac('sha256', 'WebAppData').update(process.env.TELEGRAM_BOT_TOKEN ?? '').digest();
    const dataCheckString = Array.from(params.entries())
      .filter(([key]) => key !== 'hash')
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([key, value]) => `${key}=${value}`)
      .join('\n');

    const computedHash = createHmac('sha256', secretKey).update(dataCheckString).digest('hex');
    if (computedHash !== hash) {
      return { ok: false, error: 'Invalid Telegram signature' };
    }

    return fallback;
  }

  private issueTokens(user: AuthUser): AuthTokens {
    const accessToken = this.signToken({ sub: String(user.id), role: 'user' });
    const refreshToken = this.signToken({ sub: String(user.id), type: 'refresh' });
    db.prepare('DELETE FROM refresh_tokens WHERE userId = ?').run(user.id);
    db.prepare('INSERT INTO refresh_tokens (userId, token, createdAt) VALUES (?, ?, ?)').run(user.id, refreshToken, new Date().toISOString());
    return { accessToken, refreshToken };
  }

  private signToken(payload: Record<string, string>): string {
    const header = Buffer.from(JSON.stringify({ alg: 'sha256', typ: 'JWT' })).toString('base64url');
    const body = Buffer.from(JSON.stringify(payload)).toString('base64url');
    const signature = createHash('sha256').update(`${header}.${body}`).digest('hex');
    return `${header}.${body}.${signature}`;
  }

}
