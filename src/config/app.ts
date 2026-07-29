import dotenv from 'dotenv';

dotenv.config();

export const appConfig = {
  nodeEnv: process.env.NODE_ENV ?? 'development',
  port: Number(process.env.PORT ?? '4000'),
  apiPrefix: '/api',
  jwtSecret: process.env.JWT_SECRET ?? 'dev-secret',
  jwtRefreshSecret: process.env.JWT_REFRESH_SECRET ?? 'dev-refresh-secret',
  telegramBotToken: process.env.TELEGRAM_BOT_TOKEN ?? '',
  tronFullNode: process.env.TRON_FULL_NODE ?? 'https://nile.trongrid.io',
  tronSolidityNode: process.env.TRON_SOLIDITY_NODE ?? 'https://nile.trongrid.io',
  tronEventServer: process.env.TRON_EVENT_SERVER ?? 'https://nile.trongrid.io',
  tronPrivateKey: process.env.TRON_PRIVATE_KEY ?? '',
  redisUrl: process.env.REDIS_URL ?? 'redis://127.0.0.1:6379',
  uploadDir: process.env.UPLOAD_DIR ?? 'uploads',
  corsOrigin: process.env.CORS_ORIGIN ?? '*'
};
