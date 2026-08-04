import type { Application } from 'express';

export function applySecurityMiddleware(app: Application): void {
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    next();
  });
}
