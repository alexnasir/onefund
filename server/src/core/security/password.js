const bcrypt = require('bcryptjs');
const env = require('../config/env');

const passwordService = {
  /**
   * Hash a plain-text password
   */
  async hash(plain) {
    return bcrypt.hash(plain, env.bcryptRounds);
  },

  /**
   * Compare plain text against a hash
   */
  async compare(plain, hash) {
    return bcrypt.compare(plain, hash);
  },
};

module.exports = passwordService;
