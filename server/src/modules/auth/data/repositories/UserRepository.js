const db = require('../../../../core/database/knex');
const IUserRepository = require('../../domain/repositories/IUserRepository');
const { USER_TABLE, ROLE_TABLE } = require('../models/UserModel');

/**
 * UserRepository — concrete implementation of IUserRepository.
 */
class UserRepository extends IUserRepository {
  _baseQuery() {
    return db(USER_TABLE)
      .leftJoin(`${ROLE_TABLE}`, `${USER_TABLE}.role_id`, `${ROLE_TABLE}.id`)
      .select(
        `${USER_TABLE}.*`,
        `${ROLE_TABLE}.name as role_name`
      );
  }

  async findById(id) {
    return this._baseQuery().where(`${USER_TABLE}.id`, id).first();
  }

  async findByEmail(email) {
    return this._baseQuery().where(`${USER_TABLE}.email`, email).first();
  }

  async create(data) {
    const [user] = await db(USER_TABLE).insert(data).returning('*');
    return user;
  }

  async update(id, data) {
    const [user] = await db(USER_TABLE)
      .where('id', id)
      .update({ ...data, updated_at: db.fn.now() })
      .returning('*');
    return user;
  }

  async updateRefreshToken(id, token) {
    return db(USER_TABLE).where('id', id).update({ refresh_token: token, updated_at: db.fn.now() });
  }

  async setResetToken(email, token, expires) {
    return db(USER_TABLE).where('email', email).update({
      reset_password_token: token,
      reset_password_expires: expires,
      updated_at: db.fn.now(),
    });
  }

  async findByResetToken(token) {
    return db(USER_TABLE)
      .where('reset_password_token', token)
      .where('reset_password_expires', '>', new Date())
      .first();
  }
}

module.exports = new UserRepository();
