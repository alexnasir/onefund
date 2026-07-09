const registerUseCase = require('../../application/usecases/RegisterUseCase');
const loginUseCase = require('../../application/usecases/LoginUseCase');
const refreshTokenUseCase = require('../../application/usecases/RefreshTokenUseCase');
const forgotPasswordUseCase = require('../../application/usecases/ForgotPasswordUseCase');
const resetPasswordUseCase = require('../../application/usecases/ResetPasswordUseCase');
const changePasswordUseCase = require('../../application/usecases/ChangePasswordUseCase');
const UserMapper = require('../../presentation/mappers/UserMapper');
const { sendSuccess, sendCreated } = require('../../../../core/helpers/response');

/**
 * AuthController — thin controller, delegates all logic to use cases.
 */
class AuthController {
  async register(req, res, next) {
    try {
      const result = await registerUseCase.execute(req.body);
      sendCreated(res, result, 'Account created successfully.');
    } catch (err) { next(err); }
  }

  async login(req, res, next) {
    try {
      const result = await loginUseCase.execute(req.body);
      sendSuccess(res, result, 'Login successful.');
    } catch (err) { next(err); }
  }

  async refreshToken(req, res, next) {
    try {
      const result = await refreshTokenUseCase.execute(req.body);
      sendSuccess(res, result, 'Tokens refreshed.');
    } catch (err) { next(err); }
  }

  async logout(req, res, next) {
    try {
      const userRepository = require('../../data/repositories/UserRepository');
      await userRepository.updateRefreshToken(req.user.id, null);
      sendSuccess(res, null, 'Logged out successfully.');
    } catch (err) { next(err); }
  }

  async me(req, res, next) {
    try {
      const dto = UserMapper.toResponseDTO(UserMapper.toDomain(req.user));
      sendSuccess(res, dto, 'Profile retrieved.');
    } catch (err) { next(err); }
  }

  async forgotPassword(req, res, next) {
    try {
      await forgotPasswordUseCase.execute(req.body);
      sendSuccess(res, null, 'If that email exists, a reset link has been sent.');
    } catch (err) { next(err); }
  }

  async resetPassword(req, res, next) {
    try {
      await resetPasswordUseCase.execute(req.body);
      sendSuccess(res, null, 'Password reset successfully.');
    } catch (err) { next(err); }
  }

  async changePassword(req, res, next) {
    try {
      await changePasswordUseCase.execute({ userId: req.user.id, ...req.body });
      sendSuccess(res, null, 'Password changed successfully.');
    } catch (err) { next(err); }
  }
}

module.exports = new AuthController();
