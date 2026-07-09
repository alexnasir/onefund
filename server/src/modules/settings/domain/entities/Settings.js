/**
 * Settings domain entity — represents user-level preferences.
 */
class Settings {
  constructor({ userId, themePreference, notificationPreferences, emailAlerts }) {
    this.userId = userId;
    this.themePreference = themePreference || 'light';
    this.notificationPreferences = notificationPreferences || {
      pushEnabled: true,
      emailEnabled: true,
      smsEnabled: false,
    };
    this.emailAlerts = emailAlerts !== undefined ? emailAlerts : true;
  }
}

module.exports = Settings;
