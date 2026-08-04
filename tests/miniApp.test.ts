import test from 'node:test';
import assert from 'node:assert/strict';
import { createMiniAppWallet, queueMiniAppPayout } from '../src/services/miniAppService.js';

test('createMiniAppWallet returns a wallet payload', async () => {
  const wallet = await createMiniAppWallet();

  assert.ok(wallet.address);
  assert.ok(wallet.publicKey);
  assert.ok(wallet.privateKey || wallet.address.startsWith('T'));
});

test('queueMiniAppPayout returns a queue payload', async () => {
  const payout = await queueMiniAppPayout('T1234567890', 2.5);

  assert.equal(payout.recipientAddress, 'T1234567890');
  assert.equal(payout.amount, 2.5);
});
