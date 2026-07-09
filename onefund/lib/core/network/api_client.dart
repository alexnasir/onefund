import 'dart:convert';
import 'dart:io';
import 'package:http/http.dart' as http;
import '../storage/token_storage.dart';
import '../constants/api_constants.dart';
import '../errors/api_exception.dart';

/// Central HTTP client.
/// Automatically attaches Authorization header and handles token refresh.
class ApiClient {
  ApiClient._();
  static final ApiClient instance = ApiClient._();

  final http.Client _client = http.Client();

  // ─── Helpers ────────────────────────────────────────────────────────────────

  Future<Map<String, String>> _headers({bool auth = true}) async {
    final headers = <String, String>{
      HttpHeaders.contentTypeHeader: 'application/json',
      HttpHeaders.acceptHeader: 'application/json',
    };
    if (auth) {
      final token = await TokenStorage.getAccessToken();
      if (token != null) headers[HttpHeaders.authorizationHeader] = 'Bearer $token';
    }
    return headers;
  }

  Uri _uri(String path, [Map<String, dynamic>? query]) {
    final base = Uri.parse(ApiConstants.baseUrl);
    final uri = Uri(
      scheme: base.scheme,
      host: base.host,
      port: base.port,
      path: '${base.path}$path',
      queryParameters: query?.map((k, v) => MapEntry(k, v.toString())),
    );
    return uri;
  }

  Map<String, dynamic> _parse(http.Response response) {
    final body = jsonDecode(response.body) as Map<String, dynamic>;
    if (response.statusCode >= 200 && response.statusCode < 300) return body;
    throw ApiException(
      message: body['message'] as String? ?? 'An error occurred.',
      statusCode: response.statusCode,
      errors: body['errors'] as Map<String, dynamic>?,
    );
  }

  /// Attempt a silent token refresh then retry original request once.
  Future<http.Response> _withRefresh(Future<http.Response> Function() call) async {
    var response = await call();
    if (response.statusCode == 401) {
      final refreshed = await _tryRefresh();
      if (refreshed) response = await call();
    }
    return response;
  }

  Future<bool> _tryRefresh() async {
    final refresh = await TokenStorage.getRefreshToken();
    if (refresh == null) return false;
    try {
      final resp = await _client.post(
        _uri(ApiConstants.refreshToken),
        headers: await _headers(auth: false),
        body: jsonEncode({'refreshToken': refresh}),
      );
      if (resp.statusCode == 200) {
        final data = (jsonDecode(resp.body) as Map)['data'] as Map;
        await TokenStorage.saveTokens(
          accessToken: data['accessToken'] as String,
          refreshToken: data['refreshToken'] as String,
        );
        return true;
      }
    } catch (_) {}
    await TokenStorage.clear();
    return false;
  }

  // ─── Public methods ─────────────────────────────────────────────────────────

  Future<Map<String, dynamic>> get(
    String path, {
    Map<String, dynamic>? query,
    bool auth = true,
  }) async {
    final response = await _withRefresh(
      () async => _client.get(_uri(path, query), headers: await _headers(auth: auth)),
    );
    return _parse(response);
  }

  Future<Map<String, dynamic>> post(
    String path,
    Map<String, dynamic> body, {
    bool auth = true,
  }) async {
    final response = await _withRefresh(
      () async => _client.post(
        _uri(path),
        headers: await _headers(auth: auth),
        body: jsonEncode(body),
      ),
    );
    return _parse(response);
  }

  Future<Map<String, dynamic>> put(
    String path,
    Map<String, dynamic> body, {
    bool auth = true,
  }) async {
    final response = await _withRefresh(
      () async => _client.put(
        _uri(path),
        headers: await _headers(auth: auth),
        body: jsonEncode(body),
      ),
    );
    return _parse(response);
  }

  Future<Map<String, dynamic>> delete(String path, {bool auth = true}) async {
    final response = await _withRefresh(
      () async => _client.delete(_uri(path), headers: await _headers(auth: auth)),
    );
    return _parse(response);
  }
}
