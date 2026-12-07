import express from 'express';
import rootRouter from './routes/rootRouter.mjs';
import usersRouter from './routes/usersRouter.mjs';
import articlesRouter from './routes/articlesRouter.mjs';
import { sessionMiddleware } from './middlewares/workSessionMid.mjs';
import { errorHandler, notFoundHandler } from './middlewares/errorMid.mjs';

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(sessionMiddleware);

app.use('/', rootRouter);
app.use('/users', usersRouter);
app.use('/articles', articlesRouter);

app.use(notFoundHandler);
app.use(errorHandler);

export { app };
