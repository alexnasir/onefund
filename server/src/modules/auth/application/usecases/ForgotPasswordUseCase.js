const crypto = require('crypto');
const userRepository = require('../../data/repositories/UserRepository');
const emailService = require('../../../../core/services/EmailService');

class ForgotPasswordUseCase {
  async execute({ email }) {
    const user = await userRepository.findByEmail(email);
    // Always return success to prevent email enumeration
    if (!user) return;

    const token = crypto.randomBytes(32).toString('hex');
    const expires = new Date(Date.now() + 60 * 60 * 1000); // 1 hour
    await userRepository.setResetToken(email, token, expires);
    await emailService.sendPasswordReset(email, token);
  }
}

module.exports = new ForgotPasswordUseCase();
