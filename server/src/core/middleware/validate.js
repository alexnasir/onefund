const { validationResult } = require('express-validator');
const { ValidationError } = require('../exceptions/AppError');

/**
 * Run express-validator checks and throw ValidationError if any fail.
 */
function validate(req, _res, next) {
  const result = validationResult(req);
  if (!result.isEmpty()) {
    const errors = result.array().reduce((acc, err) => {
      acc[err.path] = err.msg;
      return acc;
    }, {});
    throw new ValidationError('Validation failed', errors);
  }
  next();
}

module.exports = validate;
