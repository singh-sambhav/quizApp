import dotenv from 'dotenv';
dotenv.config();

import http from 'http';
import express, { Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { connectMongoDB } from './config/db';
import { getRedisClient } from './config/redis';
import { requestLogger } from './middleware/logger';
import { rateLimiter } from './middleware/rateLimiter';
import { errorHandler } from './middleware/errorHandler';
import { realtimeService } from './service/realtime.service';
import routes from './routes';

const app = express();
const PORT = process.env.PORT || 5000;

const httpServer = http.createServer(app);

app.use(cors());

app.use(express.json());


app.use(requestLogger);


app.get('/health', (_req: Request, res: Response) => {
  res.status(200).json({
    status: 'ok',
    message: 'BrainBolt is running',
    wsConnections: realtimeService.getConnectedCount(),
  });
});


app.use('/v1', routes);


app.use(errorHandler);

async function bootstrap(): Promise<void> {
  try {
    await connectMongoDB();

    getRedisClient();

    // Initialize Socket.IO on the shared HTTP server
    realtimeService.initialize(httpServer);

    // Start HTTP + WebSocket server
    httpServer.listen(PORT, () => {
      console.log(`BrainBolt server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

bootstrap();

export default app;
