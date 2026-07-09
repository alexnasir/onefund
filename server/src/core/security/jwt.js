const jwt = require('jsonwebtoken');
const env = require('../config/env');

const jwtService = {
  /**
   * Sign an access token
   * @param {object} payload
   * @returns {string}
   */
  signAccessToken(payload) {
    return jwt.sign(payload, env.jwt.accessSecret, {
      expiresIn: env.jwt.accessExpiresIn,
      issuer: 'onefund',
    });
  },

  /**
   * Sign a refresh token
   * @param {object} payload
   * @returns {string}
   */
  signRefreshToken(payload) {
    return jwt.sign(payload, env.jwt.refreshSecret, {
      expiresIn: env.jwt.refreshExpiresIn,
      issuer: 'onefund',
    });
  },

  /**
   * Verify an access token
   * @param {string} token
   * @returns {object}
   */
  verifyAccessToken(token) {
    return jwt.verify(token, env.jwt.accessSecret, { issuer: 'onefund' });
  },

  /**
   * Verify a refresh token
   * @param {string} token
   * @returns {object}
   */
  verifyRefreshToken(token) {
    return jwt.verify(token, env.jwt.refreshSecret, { issuer: 'onefund' });
  },

  /**
   * Decode without verifying (for inspection only)
   */
  decode(token) {
    return jwt.decode(token);
  },
};

module.exports = jwtService;
