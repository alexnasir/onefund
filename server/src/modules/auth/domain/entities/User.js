/**
 * User Domain Entity — pure business object, no DB dependencies.
 */
class User {
  constructor({ id, name, email, roleId, roleName, avatarUrl, isActive, emailVerified, notificationPreferences, themePreference, createdAt }) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.roleId = roleId;
    this.roleName = roleName;
    this.avatarUrl = avatarUrl || null;
    this.isActive = isActive;
    this.emailVerified = emailVerified;
    this.notificationPreferences = notificationPreferences || {};
    this.themePreference = themePreference || 'light';
    this.createdAt = createdAt;
  }
}

module.exports = User;
