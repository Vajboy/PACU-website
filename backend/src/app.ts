import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import { config } from './config/env';
import routes from './routes';
import { errorHandler } from './middleware/errorHandler';

const app = express();

// Trust reverse proxy (Nginx, Railway, Render, etc.) — needed for rate limiting & secure cookies
app.set('trust proxy', 1);

// Security headers
app.use(helmet());

// CORS — allow credentials so browsers can send the HttpOnly auth cookie
const corsOptions: cors.CorsOptions = {
    origin: config.CORS_ORIGIN === '*' ? '*' : config.CORS_ORIGIN.split(',').map(o => o.trim()),
    credentials: config.CORS_ORIGIN !== '*', // credentials only when origin is locked
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
};
app.use(cors(corsOptions));

// Logging — 'combined' (Apache format) in production, 'dev' in development
app.use(morgan(config.NODE_ENV === 'production' ? 'combined' : 'dev'));

// Body parsing — limit to 10kb to guard against payload attacks
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));

// Cookie parsing — used to read HttpOnly auth cookie from browsers
app.use(cookieParser(config.COOKIE_SECRET));

// Routes
app.use('/api', routes);

// Global Error Handler
app.use(errorHandler);

export default app;
