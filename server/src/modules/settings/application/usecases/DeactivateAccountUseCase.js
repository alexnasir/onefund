const userRepository = require('../../../auth/data/repositories/UserRepository');

class DeactivateAccountUseCase {
  async execute(userId) {
    await userRepository.update(userId, {
      is_active: false,
      refresh_token: null,
    });
  }
}

module.exports = new DeactivateAccountUseCase();
