const logger = require('../logger');
const { sendError } = require('../helpers/response');
const { AppError } = require('../exceptions/AppError');
const env = require('../config/env');

/**
 * Central error handling middleware.
 * Must be registered last in Express.
 */
// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  logger.error(err.message, {
    stack: env.isDev ? err.stack : undefined,
    path: req.path,
    method: req.method,
  });

  if (err instanceof AppError) {
    return sendError(res, err.message, err.statusCode, err.errors);
  }

  // Knex / DB constraint errors
  if (err.code === '23505') {
    return sendError(res, 'Duplicate entry — resource already exists.', 409);
  }
  if (err.code === '23503') {
    return sendError(res, 'Referenced resource does not exist.', 400);
  }

  // Fallback
  const message = env.isProd ? 'An unexpected error occurred.' : err.message;
  return sendError(res, message, 500);
}

module.exports = errorHandler;
