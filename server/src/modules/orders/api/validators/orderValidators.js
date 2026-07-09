const { body, query, param } = require('express-validator');
const { ORDER_STATUS } = require('../../../../core/constants');

const createOrderValidator = [
  body('customerId').isUUID().withMessage('Valid customerId is required'),
  body('items').isArray({ min: 1 }).withMessage('At least one item is required'),
  body('items.*.productName').notEmpty().withMessage('Product name is required'),
  body('items.*.unit_price').isFloat({ min: 0 }).withMessage('Valid unit price is required'),
  body('items.*.quantity').isInt({ min: 1 }).withMessage('Quantity must be at least 1'),
  body('notes').optional().isString().isLength({ max: 1000 }),
];

const updateOrderValidator = [
  param('id').isUUID().withMessage('Valid order ID is required'),
  body('status').optional().isIn(Object.values(ORDER_STATUS)).withMessage('Invalid status'),
  body('notes').optional().isString().isLength({ max: 1000 }),
];

const listOrdersValidator = [
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 100 }),
  query('status').optional().isIn(Object.values(ORDER_STATUS)),
  query('search').optional().isString().trim().isLength({ max: 100 }),
  query('sortBy').optional().isIn(['created_at', 'total', 'status', 'order_number']),
  query('sortDir').optional().isIn(['asc', 'desc']),
];

module.exports = { createOrderValidator, updateOrderValidator, listOrdersValidator };
