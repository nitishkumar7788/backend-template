import express from 'express';
import morgan from 'morgan';
import routes from './routes/index.js';
import i18nMiddleware from './core/config/i18n.config.js';
import { errorConverter, errorHandler } from './core/middlewares/error.middleware.js';

const app = express();

app.use(express.json());
app.use(i18nMiddleware);

app.use('/v1/api', routes);

app.use(morgan('dev')); // or 'combined' for Apache-style logs

app.use(errorConverter);
app.use(errorHandler);

export default app;
