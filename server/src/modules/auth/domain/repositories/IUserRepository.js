/**
 * IUserRepository — Domain interface (contract).
 * Implementations live in data/repositories.
 * Never import DB here.
 */
class IUserRepository {
  // eslint-disable-next-line no-unused-vars
  async findById(id) { throw new Error('Not implemented'); }
  // eslint-disable-next-line no-unused-vars
  async findByEmail(email) { throw new Error('Not implemented'); }
  // eslint-disable-next-line no-unused-vars
  async create(data) { throw new Error('Not implemented'); }
  // eslint-disable-next-line no-unused-vars
  async update(id, data) { throw new Error('Not implemented'); }
  // eslint-disable-next-line no-unused-vars
  async updateRefreshToken(id, token) { throw new Error('Not implemented'); }
  // eslint-disable-next-line no-unused-vars
  async setResetToken(email, token, expires) { throw new Error('Not implemented'); }
  // eslint-disable-next-line no-unused-vars
  async findByResetToken(token) { throw new Error('Not implemented'); }
}

module.exports = IUserRepository;
