const userRepository = require('../../../auth/data/repositories/UserRepository');
const { NotFoundError } = require('../../../../core/exceptions/AppError');

class UpdateNotificationsUseCase {
  async execute(userId, preferences) {
    const existing = await userRepository.findById(userId);
    if (!existing) throw new NotFoundError('User not found.');

    // Merge with existing preferences (patch semantics)
    const current = existing.notification_preferences || {};
    const merged = { ...current, ...preferences };

    await userRepository.update(userId, { notification_preferences: JSON.stringify(merged) });
    return merged;
  }
}

module.exports = new UpdateNotificationsUseCase();
