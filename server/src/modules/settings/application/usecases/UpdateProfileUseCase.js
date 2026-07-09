const userRepository = require('../../../auth/data/repositories/UserRepository');
const UserMapper = require('../../../auth/presentation/mappers/UserMapper');
const { NotFoundError } = require('../../../../core/exceptions/AppError');

class UpdateProfileUseCase {
  async execute(userId, { name, avatarUrl }) {
    const existing = await userRepository.findById(userId);
    if (!existing) throw new NotFoundError('User not found.');

    const update = {};
    if (name !== undefined)      update.name = name;
    if (avatarUrl !== undefined)  update.avatar_url = avatarUrl;

    const row = await userRepository.update(userId, update);
    const updated = await userRepository.findById(row.id);
    return UserMapper.toResponseDTO(UserMapper.toDomain(updated));
  }
}

module.exports = new UpdateProfileUseCase();
