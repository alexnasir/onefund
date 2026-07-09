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
app.use(cors({
  origin: env.cors.origin,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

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
