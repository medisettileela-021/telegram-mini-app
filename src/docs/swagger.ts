import swaggerJsdoc from 'swagger-jsdoc';
import path from 'node:path';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Telegram Mini App Backend API',
      version: '1.0.0',
      description: 'Production-ready backend API for Telegram Mini App applications.'
    },
    servers: [{ url: 'http://localhost:4000/api' }]
  },
  apis: [path.resolve('src/routes/**/*.ts')]
};

export const swaggerSpec = swaggerJsdoc(options);
