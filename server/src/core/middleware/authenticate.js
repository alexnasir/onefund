const jwtService = require('../security/jwt');
const { UnauthorizedError } = require('../exceptions/AppError');
const userRepository = require('../../modules/auth/data/repositories/UserRepository');

/**
 * Middleware: Verify JWT access token and attach user to request.
 */
async function authenticate(req, _res, next) {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new UnauthorizedError('Missing or invalid Authorization header');
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwtService.verifyAccessToken(token);

    const user = await userRepository.findById(decoded.sub);
    if (!user || !user.is_active) {
      throw new UnauthorizedError('User not found or inactive');
    }

    req.user = user;
    next();
  } catch (err) {
    if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
      next(new UnauthorizedError('Invalid or expired token'));
    } else {
      next(err);
    }
  }
}

module.exports = authenticate;
