const userRepository = require('../../../auth/data/repositories/UserRepository');
const UserMapper = require('../../../auth/presentation/mappers/UserMapper');
const { NotFoundError } = require('../../../../core/exceptions/AppError');

class GetProfileUseCase {
  async execute(userId) {
    const row = await userRepository.findById(userId);
    if (!row) throw new NotFoundError('User not found.');
    return UserMapper.toResponseDTO(UserMapper.toDomain(row));
  }
}

module.exports = new GetProfileUseCase();
