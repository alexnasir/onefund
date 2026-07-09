/**
 * Standardised API response helpers.
 * Every response follows: { success, message, data, errors, meta }
 */

const sendSuccess = (res, data = null, message = 'Operation completed successfully.', statusCode = 200, meta = null) => {
  const body = { success: true, message, data };
  if (meta) body.meta = meta;
  return res.status(statusCode).json(body);
};

const sendCreated = (res, data = null, message = 'Resource created successfully.') =>
  sendSuccess(res, data, message, 201);

const sendError = (res, message = 'An error occurred.', statusCode = 500, errors = null) =>
  res.status(statusCode).json({ success: false, message, data: null, errors });

const sendPaginated = (res, data, pagination, message = 'Data retrieved successfully.') =>
  sendSuccess(res, data, message, 200, { pagination });

module.exports = { sendSuccess, sendCreated, sendError, sendPaginated };
