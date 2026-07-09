import 'package:shared_preferences/shared_preferences.dart';

/// Cross-platform token storage — singleton prefs instance to avoid race conditions.
class TokenStorage {
  TokenStorage._();

  static const _accessKey  = 'onefund_access_token';
  static const _refreshKey = 'onefund_refresh_token';

  // Cached instance — avoids async init races
  static SharedPreferences? _prefs;

  static Future<SharedPreferences> _getPrefs() async {
    _prefs ??= await SharedPreferences.getInstance();
    return _prefs!;
  }

  static Future<void> saveTokens({
    required String accessToken,
    required String refreshToken,
  }) async {
    final prefs = await _getPrefs();
    await prefs.setString(_accessKey,  accessToken);
    await prefs.setString(_refreshKey, refreshToken);
    // Force flush on web
    _prefs = prefs;
  }

  static Future<String?> getAccessToken() async {
    final prefs = await _getPrefs();
    // Reload from disk to ensure we have latest value
    await prefs.reload();
    return prefs.getString(_accessKey);
  }

  static Future<String?> getRefreshToken() async {
    final prefs = await _getPrefs();
    return prefs.getString(_refreshKey);
  }

  static Future<void> clear() async {
    final prefs = await _getPrefs();
    await prefs.remove(_accessKey);
    await prefs.remove(_refreshKey);
  }

  static Future<bool> hasToken() async {
    final t = await getAccessToken();
    return t != null && t.isNotEmpty;
  }
}
