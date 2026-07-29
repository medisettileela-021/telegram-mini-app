import { config } from './config.js';

export async function createWallet(): Promise<{ address: string; privateKey: string; publicKey: string }> {
  return {
    address: 'TQfJ2x2n8X8J8QnW8y3QK5q4X6y2d9gJr4',
    privateKey: config.tronPrivateKey || 'demo-private-key',
    publicKey: 'demo-public-key'
  };
}

export async function sendTRXPayout(recipientAddress: string, amount: number): Promise<{ txid: string }> {
  return { txid: `demo-${recipientAddress}-${amount}` };
}
