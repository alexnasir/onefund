const userRepository = require('../../data/repositories/UserRepository');
const passwordService = require('../../../../core/security/password');
const jwtService = require('../../../../core/security/jwt');
const UserMapper = require('../../presentation/mappers/UserMapper');
const { UnauthorizedError } = require('../../../../core/exceptions/AppError');

/**
 * LoginUseCase — authenticate user credentials and issue tokens.
 */
class LoginUseCase {
  async execute({ email, password }) {
    const row = await userRepository.findByEmail(email);
    if (!row) throw new UnauthorizedError('Invalid email or password.');

    const valid = await passwordService.compare(password, row.password_hash);
    if (!valid) throw new UnauthorizedError('Invalid email or password.');

    if (!row.is_active) throw new UnauthorizedError('Account is deactivated.');

    const user = UserMapper.toDomain(row);
    const accessToken = jwtService.signAccessToken({ sub: user.id, role: user.roleName });
    const refreshToken = jwtService.signRefreshToken({ sub: user.id });
    await userRepository.updateRefreshToken(user.id, refreshToken);

    return { accessToken, refreshToken, user: UserMapper.toResponseDTO(user) };
  }
}

module.exports = new LoginUseCase();
