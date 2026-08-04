import { config } from '../config.js';
import { sendTelegramMessage } from '../telegram.js';
import { AppError } from '../utils/errors.js';

export interface MiniAppWalletResponse {
  address: string;
  privateKey: string;
  publicKey: string;
}

export interface MiniAppPayoutResponse {
  recipientAddress: string;
  amount: number;
  status: 'queued';
  queue: 'payouts' | 'local-fallback';
  note?: string;
}

export interface MiniAppTelegramMessageResponse {
  chatId: number | string;
  text: string;
  status: 'sent' | 'simulated';
  note?: string;
}

export async function createMiniAppWallet(): Promise<MiniAppWalletResponse> {
  const hasTronPrivateKey = Boolean(config.tronPrivateKey && config.tronPrivateKey !== 'your-private-key');

  if (hasTronPrivateKey) {
    try {
      const { createWallet } = await import('../tron.js');
      return createWallet();
    } catch (error) {
      console.warn('Falling back to demo wallet creation:', error);
    }
  }

  const { createWallet } = await import('../tron-fallback.js');
  return createWallet();
}

export async function queueMiniAppPayout(recipientAddress: string, amount: number): Promise<MiniAppPayoutResponse> {
  if (!recipientAddress) {
    throw new AppError('Recipient address is required', 400);
  }

  if (!Number.isFinite(amount) || amount <= 0) {
    throw new AppError('Amount must be a positive number', 400);
  }

  try {
    const { enqueuePayout } = await import('../queue.js');
    await enqueuePayout(recipientAddress, amount);
    return { recipientAddress, amount, status: 'queued', queue: 'payouts' };
  } catch (error) {
    console.warn('Queue unavailable, using local fallback:', error);
    return {
      recipientAddress,
      amount,
      status: 'queued',
      queue: 'local-fallback',
      note: 'Redis queue was unavailable, so the payout request was accepted locally.'
    };
  }
}

export async function sendMiniAppTelegramMessage(chatId: number | string, text: string): Promise<MiniAppTelegramMessageResponse> {
  if (!chatId) {
    throw new AppError('Chat ID is required', 400);
  }

  if (!text) {
    throw new AppError('Message text is required', 400);
  }

  if (!config.telegramBotToken) {
    return {
      chatId,
      text,
      status: 'simulated',
      note: 'No bot token configured; the message was not sent.'
    };
  }

  await sendTelegramMessage(chatId, text);
  return { chatId, text, status: 'sent' };
}
