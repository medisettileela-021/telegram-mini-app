import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { AuthService } from '../src/services/authService.js';

test('register and login issue JWT tokens for a persisted user', async () => {
  const tempDir = mkdtempSync(path.join(tmpdir(), 'miniapp-auth-'));
  const dbPath = path.join(tempDir, 'auth.sqlite');
  const authService = new AuthService(dbPath);

  try {
    const registration = await authService.register('strong-password', 101, {
      username: 'demo',
      firstName: 'Demo',
      lastName: 'User'
    });

    assert.ok(registration.tokens.accessToken);
    assert.ok(registration.tokens.refreshToken);

    const login = await authService.login('strong-password', 101);
    assert.equal(login.user.id, registration.user.id);
    assert.ok(login.tokens.accessToken);
  } finally {
    rmSync(tempDir, { recursive: true, force: true });
  }
});
