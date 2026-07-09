const User = require('../../domain/entities/User');

/**
 * UserMapper — converts raw DB rows ↔ domain entities ↔ response DTOs.
 */
const UserMapper = {
  toDomain(row) {
    if (!row) return null;
    return new User({
      id: row.id,
      name: row.name,
      email: row.email,
      roleId: row.role_id,
      roleName: row.role_name,
      avatarUrl: row.avatar_url,
      isActive: row.is_active,
      emailVerified: row.email_verified,
      notificationPreferences: row.notification_preferences,
      themePreference: row.theme_preference,
      createdAt: row.created_at,
    });
  },

  toResponseDTO(user) {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.roleName,
      avatarUrl: user.avatarUrl,
      themePreference: user.themePreference,
      notificationPreferences: user.notificationPreferences,
      emailVerified: user.emailVerified,
      createdAt: user.createdAt,
    };
  },
};

module.exports = UserMapper;
