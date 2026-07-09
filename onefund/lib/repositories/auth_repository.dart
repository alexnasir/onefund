import '../core/network/api_client.dart';
import '../core/constants/api_constants.dart';
import '../core/storage/token_storage.dart';
import '../models/user_model.dart';

class AuthRepository {
  final _client = ApiClient.instance;

  Future<UserModel> login(String email, String password) async {
    final res = await _client.post(
      ApiConstants.login,
      {'email': email, 'password': password},
      auth: false,
    );
    final data = res['data'] as Map<String, dynamic>;
    await TokenStorage.saveTokens(
      accessToken:  data['accessToken']  as String,
      refreshToken: data['refreshToken'] as String,
    );
    return UserModel.fromJson(data['user'] as Map<String, dynamic>);
  }

  Future<void> logout() async {
    try {
      await _client.post(ApiConstants.logout, {});
    } finally {
      await TokenStorage.clear();
    }
  }

  Future<UserModel> getProfile() async {
    final res = await _client.get(ApiConstants.me);
    return UserModel.fromJson(res['data'] as Map<String, dynamic>);
  }

  Future<void> forgotPassword(String email) async {
    await _client.post(ApiConstants.forgotPassword, {'email': email}, auth: false);
  }

  Future<void> changePassword(String current, String next) async {
    await _client.put(ApiConstants.changePassword, {
      'currentPassword': current,
      'newPassword': next,
    });
  }
}
