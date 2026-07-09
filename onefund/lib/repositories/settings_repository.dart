import '../core/network/api_client.dart';
import '../core/constants/api_constants.dart';
import '../models/user_model.dart';

class SettingsRepository {
  final _client = ApiClient.instance;

  Future<UserModel> getProfile() async {
    final res = await _client.get(ApiConstants.settingsProfile);
    return UserModel.fromJson(res['data'] as Map<String, dynamic>);
  }

  Future<UserModel> updateProfile({String? name, String? avatarUrl}) async {
    final res = await _client.put(ApiConstants.settingsProfile, {
      if (name != null)      'name': name,
      if (avatarUrl != null) 'avatarUrl': avatarUrl,
    });
    return UserModel.fromJson(res['data'] as Map<String, dynamic>);
  }

  Future<Map<String, dynamic>> getNotifications() async {
    final res = await _client.get(ApiConstants.settingsNotifications);
    return res['data'] as Map<String, dynamic>;
  }

  Future<Map<String, dynamic>> updateNotifications(Map<String, dynamic> prefs) async {
    final res = await _client.put(ApiConstants.settingsNotifications, prefs);
    return res['data'] as Map<String, dynamic>;
  }

  Future<void> updateTheme(String theme) async {
    await _client.put(ApiConstants.settingsTheme, {'theme': theme});
  }

  Future<void> changePassword(String current, String next) async {
    await _client.put(ApiConstants.settingsPassword, {
      'currentPassword': current,
      'newPassword': next,
    });
  }

  Future<void> deactivateAccount() async {
    await _client.delete(ApiConstants.settingsAccount);
  }
}
