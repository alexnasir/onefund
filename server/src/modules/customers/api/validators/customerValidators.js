const { body, query } = require('express-validator');

const createCustomerValidator = [
  body('name').trim().notEmpty().withMessage('Name is required').isLength({ max: 100 }),
  body('email').optional().isEmail().normalizeEmail(),
  body('phone').optional().isMobilePhone().withMessage('Invalid phone number'),
  body('address').optional().isString().isLength({ max: 500 }),
];

const updateCustomerValidator = [
  body('name').optional().trim().isLength({ min: 1, max: 100 }),
  body('email').optional().isEmail().normalizeEmail(),
  body('phone').optional().isMobilePhone(),
  body('address').optional().isString().isLength({ max: 500 }),
  body('is_active').optional().isBoolean(),
];

const listCustomersValidator = [
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 100 }),
  query('search').optional().isString().trim().isLength({ max: 100 }),
];

module.exports = { createCustomerValidator, updateCustomerValidator, listCustomersValidator };
