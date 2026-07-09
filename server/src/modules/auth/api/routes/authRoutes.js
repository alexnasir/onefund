const { Router } = require('express');
const AuthController = require('../controllers/AuthController');
const validate = require('../../../../core/middleware/validate');
const authenticate = require('../../../../core/middleware/authenticate');
const { authLimiter } = require('../../../../core/middleware/rateLimiter');
const {
  registerValidator, loginValidator, forgotPasswordValidator,
  resetPasswordValidator, changePasswordValidator, refreshTokenValidator,
} = require('../validators/authValidators');

const router = Router();

// Public routes
router.post('/register', authLimiter, registerValidator, validate, AuthController.register);
router.post('/login', authLimiter, loginValidator, validate, AuthController.login);
router.post('/refresh-token', refreshTokenValidator, validate, AuthController.refreshToken);
router.post('/forgot-password', authLimiter, forgotPasswordValidator, validate, AuthController.forgotPassword);
router.post('/reset-password', resetPasswordValidator, validate, AuthController.resetPassword);

// Protected routes
router.post('/logout', authenticate, AuthController.logout);
router.get('/me', authenticate, AuthController.me);
router.put('/change-password', authenticate, changePasswordValidator, validate, AuthController.changePassword);

module.exports = router;
