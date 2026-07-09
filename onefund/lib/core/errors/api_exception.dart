class ApiException implements Exception {
  final String message;
  final int statusCode;
  final Map<String, dynamic>? errors;

  const ApiException({
    required this.message,
    required this.statusCode,
    this.errors,
  });

  bool get isUnauthorized  => statusCode == 401;
  bool get isForbidden     => statusCode == 403;
  bool get isNotFound      => statusCode == 404;
  bool get isValidation    => statusCode == 422;
  bool get isServerError   => statusCode >= 500;

  @override
  String toString() => 'ApiException($statusCode): $message';
}
