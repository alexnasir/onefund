const userRepository = require('../../data/repositories/UserRepository');
const jwtService = require('../../../../core/security/jwt');
const UserMapper = require('../../presentation/mappers/UserMapper');
const { UnauthorizedError } = require('../../../../core/exceptions/AppError');

class RefreshTokenUseCase {
  async execute({ refreshToken }) {
    let decoded;
    try {
      decoded = jwtService.verifyRefreshToken(refreshToken);
    } catch {
      throw new UnauthorizedError('Invalid or expired refresh token.');
    }

    const row = await userRepository.findById(decoded.sub);
    if (!row || row.refresh_token !== refreshToken) {
      throw new UnauthorizedError('Refresh token mismatch.');
    }

    const user = UserMapper.toDomain(row);
    const newAccessToken = jwtService.signAccessToken({ sub: user.id, role: user.roleName });
    const newRefreshToken = jwtService.signRefreshToken({ sub: user.id });
    await userRepository.updateRefreshToken(user.id, newRefreshToken);

    return { accessToken: newAccessToken, refreshToken: newRefreshToken };
  }
}

module.exports = new RefreshTokenUseCase();
