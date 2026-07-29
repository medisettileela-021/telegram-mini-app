# Telegram Mini App Backend

This backend provides:
- password hashing and verification with bcrypt
- Telegram initData validation helpers
- TronWeb-based wallet creation and payout dispatch
- Redis-backed payout queue worker
- Telegram bot API client helpers
- Mini App wallet, payout, and Telegram message endpoints

## Available endpoints

- GET /health
- POST /auth/register
- POST /auth/login
- POST /auth/telegram/validate
- POST /wallet/create
- POST /payouts/queue
- POST /telegram/message

## Run

1. Copy .env.example to .env and fill in the values.
2. Install dependencies: npm install
3. Start development mode: npm run dev
4. Run tests: npm test
