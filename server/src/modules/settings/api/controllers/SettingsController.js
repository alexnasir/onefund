const getProfileUseCase           = require('../../application/usecases/GetProfileUseCase');
const updateProfileUseCase        = require('../../application/usecases/UpdateProfileUseCase');
const updateNotificationsUseCase  = require('../../application/usecases/UpdateNotificationsUseCase');
const updateThemeUseCase          = require('../../application/usecases/UpdateThemeUseCase');
const deactivateAccountUseCase    = require('../../application/usecases/DeactivateAccountUseCase');
const changePasswordUseCase       = require('../../../auth/application/usecases/ChangePasswordUseCase');
const { sendSuccess }             = require('../../../../core/helpers/response');

class SettingsController {
  async getProfile(req, res, next) {
    try {
      const profile = await getProfileUseCase.execute(req.user.id);
      sendSuccess(res, profile, 'Profile retrieved.');
    } catch (err) { next(err); }
  }

  async updateProfile(req, res, next) {
    try {
      const profile = await updateProfileUseCase.execute(req.user.id, req.body);
      sendSuccess(res, profile, 'Profile updated successfully.');
    } catch (err) { next(err); }
  }

  async getNotifications(req, res, next) {
    try {
      const prefs = req.user.notification_preferences || {};
      sendSuccess(res, prefs, 'Notification preferences retrieved.');
    } catch (err) { next(err); }
  }

  async updateNotifications(req, res, next) {
    try {
      const prefs = await updateNotificationsUseCase.execute(req.user.id, req.body);
      sendSuccess(res, prefs, 'Notification preferences updated.');
    } catch (err) { next(err); }
  }

  async updateTheme(req, res, next) {
    try {
      const result = await updateThemeUseCase.execute(req.user.id, req.body);
      sendSuccess(res, result, 'Theme preference updated.');
    } catch (err) { next(err); }
  }

  async changePassword(req, res, next) {
    try {
      await changePasswordUseCase.execute({ userId: req.user.id, ...req.body });
      sendSuccess(res, null, 'Password changed successfully.');
    } catch (err) { next(err); }
  }

  async deactivateAccount(req, res, next) {
    try {
      await deactivateAccountUseCase.execute(req.user.id);
      sendSuccess(res, null, 'Account deactivated successfully.');
    } catch (err) { next(err); }
  }
}

module.exports = new SettingsController();
