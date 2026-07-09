const express = require('express');
const helmet  = require('helmet');
const cors    = require('cors');
const morgan  = require('morgan');
const compression = require('compression');

const env          = require('./core/config/env');
const logger       = require('./core/logger');
const routes       = require('./routes');
const errorHandler = require('./core/middleware/errorHandler');
const { defaultLimiter } = require('./core/middleware/rateLimiter');
const { sendError } = require('./core/helpers/response');

const app = express();

// ─── Security ────────────────────────────────────────────────────────────────
app.use(helmet());

const corsOptions = {
  origin: (origin, callback) => {
    // Allow requests with no origin (mobile apps, curl, Postman)
    if (!origin) return callback(null, true);

    // In development: allow any localhost / 127.0.0.1 port (Flutter web picks random ports)
    if (env.isDev) {
      const isLocalhost = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
      if (isLocalhost) return callback(null, true);
    }

    // In production: check against the explicit allow-list
    if (env.cors.origin.includes(origin)) return callback(null, true);

    callback(new Error(`CORS: origin ${origin} not allowed`));
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
};

app.use(cors(corsOptions));
app.options('*', cors(corsOptions)); // pre-flight for all routes

// ─── Performance ─────────────────────────────────────────────────────────────
app.use(compression());

// ─── Parsing ─────────────────────────────────────────────────────────────────
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// ─── Logging ─────────────────────────────────────────────────────────────────
if (!env.isTest) {
  app.use(morgan('combined', {
    stream: { write: (msg) => logger.info(msg.trim()) },
  }));
}

// ─── Rate limiting ───────────────────────────────────────────────────────────
app.use(defaultLimiter);

// ─── Routes ──────────────────────────────────────────────────────────────────
app.use(`/api/${env.API_VERSION}`, routes);

// ─── 404 handler ─────────────────────────────────────────────────────────────
app.use((req, res) => {
  sendError(res, `Route ${req.method} ${req.path} not found.`, 404);
});

// ─── Global error handler (must be last) ─────────────────────────────────────
app.use(errorHandler);

// ─── Start server ────────────────────────────────────────────────────────────
if (require.main === module) {
  app.listen(env.PORT, () => {
    logger.info(`🚀 ${env.APP_NAME} running on port ${env.PORT} [${env.NODE_ENV}]`);
    logger.info(`   Base URL: http://localhost:${env.PORT}/api/${env.API_VERSION}`);
  });
}

module.exports = app; // exported for tests
