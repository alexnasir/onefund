const userRepository = require('../../data/repositories/UserRepository');
const passwordService = require('../../../../core/security/password');
const { NotFoundError } = require('../../../../core/exceptions/AppError');

class ResetPasswordUseCase {
  async execute({ token, password }) {
    const user = await userRepository.findByResetToken(token);
    if (!user) throw new NotFoundError('Reset token is invalid or has expired.');

    const hash = await passwordService.hash(password);
    await userRepository.update(user.id, {
      password_hash: hash,
      reset_password_token: null,
      reset_password_expires: null,
    });
  }
}

module.exports = new ResetPasswordUseCase();
