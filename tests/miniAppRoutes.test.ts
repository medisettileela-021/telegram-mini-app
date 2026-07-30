import test from 'node:test';
import assert from 'node:assert/strict';
import express from 'express';
import { once } from 'node:events';
import type { AddressInfo } from 'node:net';
import v1Routes from '../src/routes/v1Routes.js';

test('mini app wallet endpoint is exposed through the API router', async () => {
  const app = express();
  app.use('/api', v1Routes);

  const server = app.listen(0);
  await once(server, 'listening');

  try {
    const address = server.address() as AddressInfo;
    const response = await fetch(`http://127.0.0.1:${address.port}/api/wallet/create`);
    const payload = await response.json();

    assert.equal(response.status, 200);
    assert.equal(payload.ok, true);
    assert.ok(payload.wallet?.address);
  } finally {
    server.close();
    await once(server, 'close').catch(() => undefined);
  }
});
