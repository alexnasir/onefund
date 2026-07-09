const { ForbiddenError } = require('../exceptions/AppError');

/**
 * Middleware factory: Check if user has the required permission.
 * @param {string} permission  e.g. 'orders:read'
 */
function authorize(permission) {
  return async (req, _res, next) => {
    try {
      const user = req.user;
      if (!user) return next(new ForbiddenError());

      // Admin bypass — admins have all permissions
      if (user.role_name === 'admin') return next();

      const db = require('../database/knex');
      const perm = await db('permissions')
        .join('role_permissions', 'permissions.id', 'role_permissions.permission_id')
        .where('role_permissions.role_id', user.role_id)
        .where('permissions.name', permission)
        .first();

      if (!perm) throw new ForbiddenError(`Missing permission: ${permission}`);
      next();
    } catch (err) {
      next(err);
    }
  };
}

module.exports = authorize;
