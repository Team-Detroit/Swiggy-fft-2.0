import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import { config } from './config/env.js';
import healthRouter from './routes/health.js';
import communitiesRouter from './routes/communities.js';
import ordersRouter from './routes/orders.js';

const app = express();

app.use(helmet());
app.use(
  cors({
    origin: config.frontendUrl.split(',').map((u) => u.trim()),
    credentials: true,
  })
);
app.use(express.json());

app.get('/', (_req, res) => {
  res.json({ name: 'Cravely API', status: 'running' });
});

app.use('/api/health', healthRouter);
app.use('/api/communities', communitiesRouter);
app.use('/api/orders', ordersRouter);

app.listen(config.port, () => {
  console.log(`Cravely backend listening on port ${config.port}`);
});
