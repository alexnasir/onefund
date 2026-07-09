const userRepository = require('../../data/repositories/UserRepository');
const passwordService = require('../../../../core/security/password');
const { UnauthorizedError } = require('../../../../core/exceptions/AppError');

class ChangePasswordUseCase {
  async execute({ userId, currentPassword, newPassword }) {
    const user = await userRepository.findById(userId);
    const valid = await passwordService.compare(currentPassword, user.password_hash);
    if (!valid) throw new UnauthorizedError('Current password is incorrect.');

    const hash = await passwordService.hash(newPassword);
    await userRepository.update(userId, { password_hash: hash });
  }
}

module.exports = new ChangePasswordUseCase();
