import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

interface UserRow {
  id: number;
  telegramId: number | null;
  username?: string | null;
  firstName?: string | null;
  lastName?: string | null;
  passwordHash: string;
  walletAddress: string;
  createdAt: string;
}

interface RefreshTokenRow {
  id: number;
  userId: number;
  token: string;
  createdAt: string;
}

interface StoreShape {
  users: UserRow[];
  refreshTokens: RefreshTokenRow[];
}

const dbPath = path.resolve(process.cwd(), 'data', 'app-store.json');
const dir = path.dirname(dbPath);

if (!existsSync(dir)) {
  mkdirSync(dir, { recursive: true });
}

function loadStore(): StoreShape {
  if (!existsSync(dbPath)) {
    return { users: [], refreshTokens: [] };
  }

  try {
    return JSON.parse(readFileSync(dbPath, 'utf8')) as StoreShape;
  } catch {
    return { users: [], refreshTokens: [] };
  }
}

function saveStore(store: StoreShape): void {
  writeFileSync(dbPath, JSON.stringify(store, null, 2));
}

const store = loadStore();

class PreparedStatement {
  constructor(private readonly query: string) {}

  get(...args: unknown[]): unknown {
    const normalized = this.query.trim().toLowerCase();

    if (normalized.includes('select * from users where telegramid = ? or id = ?')) {
      const [telegramId] = args as [number | undefined];
      return store.users.find((user) => user.telegramId === telegramId || user.id === telegramId) ?? undefined;
    }

    if (normalized.includes('select * from users where id = ?')) {
      const [id] = args as [number];
      return store.users.find((user) => user.id === id) ?? undefined;
    }

    if (normalized.includes('select * from refresh_tokens where token = ?')) {
      const [token] = args as [string];
      return store.refreshTokens.find((entry) => entry.token === token) ?? undefined;
    }

    return undefined;
  }

  run(...args: unknown[]): { lastInsertRowid: number } {
    const normalized = this.query.trim().toLowerCase();

    if (normalized.includes('insert into users')) {
      const [telegramId, username, firstName, lastName, passwordHash, walletAddress, createdAt] = args as [number | null, string | null, string | null, string | null, string, string, string];
      const id = store.users.length + 1;
      store.users.push({
        id,
        telegramId,
        username,
        firstName,
        lastName,
        passwordHash,
        walletAddress,
        createdAt
      });
      saveStore(store);
      return { lastInsertRowid: id };
    }

    if (normalized.includes('delete from refresh_tokens where userid = ?')) {
      const [userId] = args as [number];
      store.refreshTokens = store.refreshTokens.filter((entry) => entry.userId !== userId);
      saveStore(store);
      return { lastInsertRowid: 0 };
    }

    if (normalized.includes('insert into refresh_tokens')) {
      const [userId, token, createdAt] = args as [number, string, string];
      const id = store.refreshTokens.length + 1;
      store.refreshTokens.push({ id, userId, token, createdAt });
      saveStore(store);
      return { lastInsertRowid: id };
    }

    return { lastInsertRowid: 0 };
  }
}

const db = {
  prepare(query: string): PreparedStatement {
    return new PreparedStatement(query);
  },
  exec(_query: string): void {
    // no-op for compatibility with the earlier SQLite API
  }
};

export { db };
