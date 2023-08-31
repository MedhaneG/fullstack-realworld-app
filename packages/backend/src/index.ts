import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { config } from './config';
import { errorHandler } from './middleware/errorHandler';
import { authRouter } from './routes/auth';
import { userRouter } from './routes/users';
import { articleRouter } from './routes/articles';
import { profileRouter } from './routes/profiles';
import { tagRouter } from './routes/tags';

const app = express();

app.use(helmet());
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// Routes
app.use('/api/users', authRouter);
app.use('/api/user', userRouter);
app.use('/api/articles', articleRouter);
app.use('/api/profiles', profileRouter);
app.use('/api/tags', tagRouter);

app.get('/api/health', (_, res) => res.json({ status: 'ok' }));

// Error handling
app.use(errorHandler);

if (require.main === module) {
  app.listen(config.port, () => console.log(`Server running on port ${config.port}`));
}

export { app };

