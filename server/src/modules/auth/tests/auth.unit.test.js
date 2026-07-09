/**
 * Unit tests — Auth use cases
 * Dependencies are mocked; no real DB or network calls.
 */

jest.mock('../data/repositories/UserRepository');
jest.mock('../../../core/security/password');
jest.mock('../../../core/security/jwt');

const userRepository  = require('../data/repositories/UserRepository');
const passwordService = require('../../../core/security/password');
const jwtService      = require('../../../core/security/jwt');

// Re-require use cases AFTER mocks are set up
const LoginUseCase    = require('../application/usecases/LoginUseCase');

describe('LoginUseCase', () => {
  const mockUser = {
    id: 'user-uuid-1',
    name: 'Test Admin',
    email: 'admin@onefund.co.ke',
    password_hash: '$hashed',
    is_active: true,
    role_name: 'admin',
    role_id: 'role-uuid-1',
    avatar_url: null,
    email_verified: true,
    notification_preferences: {},
    theme_preference: 'light',
    created_at: new Date(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('returns tokens and user DTO on valid credentials', async () => {
    userRepository.findByEmail.mockResolvedValue(mockUser);
    passwordService.compare.mockResolvedValue(true);
    jwtService.signAccessToken.mockReturnValue('access.token');
    jwtService.signRefreshToken.mockReturnValue('refresh.token');
    userRepository.updateRefreshToken.mockResolvedValue();

    const result = await LoginUseCase.execute({ email: 'admin@onefund.co.ke', password: 'Admin@1234' });

    expect(result.accessToken).toBe('access.token');
    expect(result.refreshToken).toBe('refresh.token');
    expect(result.user.email).toBe('admin@onefund.co.ke');
    expect(result.user.password_hash).toBeUndefined(); // never exposed
  });

  it('throws UnauthorizedError on wrong password', async () => {
    userRepository.findByEmail.mockResolvedValue(mockUser);
    passwordService.compare.mockResolvedValue(false);

    await expect(
      LoginUseCase.execute({ email: 'admin@onefund.co.ke', password: 'wrong' })
    ).rejects.toMatchObject({ statusCode: 401 });
  });

  it('throws UnauthorizedError when user not found', async () => {
    userRepository.findByEmail.mockResolvedValue(null);

    await expect(
      LoginUseCase.execute({ email: 'noone@test.com', password: 'pass' })
    ).rejects.toMatchObject({ statusCode: 401 });
  });

  it('throws UnauthorizedError when account is inactive', async () => {
    userRepository.findByEmail.mockResolvedValue({ ...mockUser, is_active: false });
    passwordService.compare.mockResolvedValue(true);

    await expect(
      LoginUseCase.execute({ email: 'admin@onefund.co.ke', password: 'Admin@1234' })
    ).rejects.toMatchObject({ statusCode: 401 });
  });
});
