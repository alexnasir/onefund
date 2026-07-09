const { body } = require('express-validator');

const updateProfileValidator = [
  body('name').optional().trim().isLength({ min: 1, max: 100 }).withMessage('Name must be 1–100 characters'),
  body('avatarUrl').optional().isURL().withMessage('Avatar must be a valid URL'),
];

const updateNotificationsValidator = [
  body('pushEnabled').optional().isBoolean(),
  body('emailEnabled').optional().isBoolean(),
  body('smsEnabled').optional().isBoolean(),
];

const updateThemeValidator = [
  body('theme').isIn(['light', 'dark', 'system']).withMessage('Theme must be light, dark, or system'),
];

module.exports = { updateProfileValidator, updateNotificationsValidator, updateThemeValidator };
