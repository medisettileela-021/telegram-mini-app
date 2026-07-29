import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { appConfig } from './config/app.js';
import v1Routes from './routes/v1Routes.js';
import { applySecurityMiddleware } from './middleware/security.js';
import { requestLogger } from './middleware/logging.js';
import { errorHandler } from './middleware/errorHandler.js';

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')));
app.use(requestLogger);
applySecurityMiddleware(app);

app.get('/', (_req, res) => {
  res.type('html').send(`
    <html>
      <head>
        <title>Telegram Mini App Backend</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 40px; background: #f5f8ff; color: #111; }
          h1 { color: #0f4c81; }
          a { color: #1a73e8; }
          .card { background: white; border-radius: 12px; padding: 24px; margin-top: 16px; box-shadow: 0 10px 25px rgba(0,0,0,0.08); }
          ul { line-height: 1.8; }
        </style>
      </head>
      <body>
        <h1>Telegram Mini App Backend</h1>
        <p>The backend is running and ready for requests.</p>
        <div class="card">
          <h2>Useful endpoints</h2>
          <ul>
            <li><a href="/api/health">/api/health</a> — service health check</li>
            <li><a href="/api/docs">/api/docs</a> — API documentation</li>
            <li><a href="/api/auth/register">/api/auth/register</a> — register user</li>
            <li><a href="/api/auth/login">/api/auth/login</a> — login user</li>
          </ul>
        </div>
      </body>
    </html>
  `);
});

app.get('/api/docs', (_req, res) => {
  res.json({
    ok: true,
    docs: 'This backend exposes endpoints under /api',
    available: [
      '/api/health',
      '/api/auth/register',
      '/api/auth/login',
      '/api/auth/refresh',
      '/api/auth/telegram/validate',
      '/api/users/me'
    ]
  });
});

app.use(appConfig.apiPrefix, v1Routes);
app.use(errorHandler);

app.listen(appConfig.port, () => {
  console.log(`Server running on port ${appConfig.port}`);
});
