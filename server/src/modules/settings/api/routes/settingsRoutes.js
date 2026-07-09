const { Router } = require('express');
const SettingsController = require('../controllers/SettingsController');
const authenticate = require('../../../../core/middleware/authenticate');
const validate     = require('../../../../core/middleware/validate');
const {
  updateProfileValidator,
  updateNotificationsValidator,
  updateThemeValidator,
} = require('../validators/settingsValidators');
const { changePasswordValidator } = require('../../../auth/api/validators/authValidators');

const router = Router();

router.use(authenticate);

router.get('/profile',                                                         SettingsController.getProfile);
router.put('/profile',         updateProfileValidator,       validate,         SettingsController.updateProfile);

router.get('/notifications',                                                   SettingsController.getNotifications);
router.put('/notifications',   updateNotificationsValidator, validate,         SettingsController.updateNotifications);

router.put('/theme',           updateThemeValidator,         validate,         SettingsController.updateTheme);

router.put('/change-password', changePasswordValidator,      validate,         SettingsController.changePassword);

router.delete('/account',                                                      SettingsController.deactivateAccount);

module.exports = router;
