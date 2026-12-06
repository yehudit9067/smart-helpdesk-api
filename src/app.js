import express from 'express';
import swaggerUi from 'swagger-ui-express';
import categoriesRoutes from './routes/categories.routes.js';
import ticketsRoutes from './routes/tickets.routes.js';
import { errorHandler } from './middlewares/errorHandler.js';
import openapi from './docs/openapi.json' with { type: 'json' };

export function createApp() {
  const app = express();
  app.use(express.json());

  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(openapi));

  app.use('/categories', categoriesRoutes);
  app.use('/tickets', ticketsRoutes);

  app.use((req, res) => {
    res.status(404).json({
      status: 'error',
      message: 'Route not found',
    });
  });

  app.use(errorHandler);

  return app;
}
