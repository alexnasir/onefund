const userRepository = require('../../../auth/data/repositories/UserRepository');
const { NotFoundError, ValidationError } = require('../../../../core/exceptions/AppError');

class UpdateThemeUseCase {
  async execute(userId, { theme }) {
    if (!['light', 'dark', 'system'].includes(theme)) {
      throw new ValidationError('Theme must be light, dark, or system');
    }
    const existing = await userRepository.findById(userId);
    if (!existing) throw new NotFoundError('User not found.');

    await userRepository.update(userId, { theme_preference: theme });
    return { theme };
  }
}

module.exports = new UpdateThemeUseCase();
