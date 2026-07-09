class UserModel {
  final String id;
  final String name;
  final String email;
  final String? role;
  final String? avatarUrl;
  final String themePreference;
  final Map<String, dynamic> notificationPreferences;

  const UserModel({
    required this.id,
    required this.name,
    required this.email,
    this.role,
    this.avatarUrl,
    this.themePreference = 'light',
    this.notificationPreferences = const {},
  });

  factory UserModel.fromJson(Map<String, dynamic> json) => UserModel(
    id: json['id'] as String,
    name: json['name'] as String,
    email: json['email'] as String,
    role: json['role'] as String?,
    avatarUrl: json['avatarUrl'] as String?,
    themePreference: json['themePreference'] as String? ?? 'light',
    notificationPreferences:
        (json['notificationPreferences'] as Map<String, dynamic>?) ?? {},
  );

  UserModel copyWith({String? name, String? avatarUrl, String? themePreference}) => UserModel(
    id: id,
    name: name ?? this.name,
    email: email,
    role: role,
    avatarUrl: avatarUrl ?? this.avatarUrl,
    themePreference: themePreference ?? this.themePreference,
    notificationPreferences: notificationPreferences,
  );
}
