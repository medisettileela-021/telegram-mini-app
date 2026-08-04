import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { AuthService } from '../src/services/authService.js';

test('protected route access works with a valid token', async () => {
  const tempDir = mkdtempSync(path.join(tmpdir(), 'miniapp-auth-'));
  const dbPath = path.join(tempDir, 'auth.sqlite');
  const authService = new AuthService(dbPath);

  try {
    const registration = await authService.register('strong-password', 77, {
      username: 'secure',
      firstName: 'Secure',
      lastName: 'User'
    });

    const payload = authService.verifyToken(registration.tokens.accessToken);
    assert.equal(payload.sub, String(registration.user.id));
  } finally {
    rmSync(tempDir, { recursive: true, force: true });
  }
});
