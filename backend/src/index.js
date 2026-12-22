import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import { config } from './config/env.js';
import healthRouter from './routes/health.js';
import communitiesRouter from './routes/communities.js';
import ordersRouter from './routes/orders.js';
import paymentsRouter from './routes/payments.js';
import pickupRouter from './routes/pickup.js';

const app = express();

app.use(helmet());
app.use(
  cors({
    origin: config.frontendUrl.split(',').map((u) => u.trim()),
    credentials: true,
  })
);

// Raw body MUST be preserved before express.json() for Razorpay webhook HMAC verification
app.use('/api/payments/webhook', express.raw({ type: 'application/json' }));
app.use(express.json());

app.get('/', (_req, res) => {
  res.json({ name: 'Cravely API', status: 'running' });
});

app.use('/api/health', healthRouter);
app.use('/api/communities', communitiesRouter);
app.use('/api/orders', ordersRouter);
app.use('/api/payments', paymentsRouter);
app.use('/api/pickup', pickupRouter);

app.listen(config.port, () => {
  console.log(`Cravely backend listening on port ${config.port}`);
});
