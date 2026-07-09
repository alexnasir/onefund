const userRepository = require('../../data/repositories/UserRepository');
const passwordService = require('../../../../core/security/password');
const jwtService = require('../../../../core/security/jwt');
const UserMapper = require('../../presentation/mappers/UserMapper');
const { ConflictError } = require('../../../../core/exceptions/AppError');
const db = require('../../../../core/database/knex');

/**
 * RegisterUseCase — handles new user registration.
 */
class RegisterUseCase {
  async execute({ name, email, password }) {
    const existing = await userRepository.findByEmail(email);
    if (existing) throw new ConflictError('An account with this email already exists.');

    const viewerRole = await db('roles').where('name', 'viewer').first();
    const passwordHash = await passwordService.hash(password);

    const row = await userRepository.create({
      name,
      email,
      password_hash: passwordHash,
      role_id: viewerRole?.id || null,
    });

    const userWithRole = await userRepository.findById(row.id);
    const user = UserMapper.toDomain(userWithRole);

    const accessToken = jwtService.signAccessToken({ sub: user.id, role: user.roleName });
    const refreshToken = jwtService.signRefreshToken({ sub: user.id });
    await userRepository.updateRefreshToken(user.id, refreshToken);

    return { accessToken, refreshToken, user: UserMapper.toResponseDTO(user) };
  }
}

module.exports = new RegisterUseCase();
