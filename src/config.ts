import dotenv from 'dotenv';

dotenv.config();

export const config = {
  port: Number(process.env.PORT ?? '4000'),
  nodeEnv: process.env.NODE_ENV ?? 'development',
  telegramBotToken: process.env.TELEGRAM_BOT_TOKEN ?? '',
  tronFullNode: process.env.TRON_FULL_NODE ?? 'https://nile.trongrid.io',
  tronSolidityNode: process.env.TRON_SOLIDITY_NODE ?? 'https://nile.trongrid.io',
  tronEventServer: process.env.TRON_EVENT_SERVER ?? 'https://nile.trongrid.io',
  tronPrivateKey: process.env.TRON_PRIVATE_KEY ?? '',
  redisUrl: process.env.REDIS_URL ?? 'redis://127.0.0.1:6379'
};
