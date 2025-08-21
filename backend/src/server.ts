import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { json } from 'express';
import authRouter from './routes/auth';
import projectsRouter from './routes/projects';

dotenv.config();

const app = express();
app.use(cors());
app.use(json());

app.get('/health', (_req, res) => {
  res.json({ ok: true, service: 'ProjectZen API' });
});

app.use('/api/auth', authRouter);
app.use('/api/projects', projectsRouter);

const port = process.env.PORT ? Number(process.env.PORT) : 4000;
app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`API listening on http://localhost:${port}`);
});


