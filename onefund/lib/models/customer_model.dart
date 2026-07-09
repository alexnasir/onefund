class CustomerModel {
  final String id;
  final String name;
  final String? email;
  final String? phone;
  final String? address;
  final String? avatarUrl;
  final bool isActive;
  final DateTime createdAt;

  // stats (populated on profile fetch)
  final int totalOrders;
  final double totalSpent;
  final int deliveredOrders;
  final int cancelledOrders;

  const CustomerModel({
    required this.id,
    required this.name,
    this.email,
    this.phone,
    this.address,
    this.avatarUrl,
    this.isActive = true,
    required this.createdAt,
    this.totalOrders = 0,
    this.totalSpent = 0,
    this.deliveredOrders = 0,
    this.cancelledOrders = 0,
  });

  factory CustomerModel.fromJson(Map<String, dynamic> json) => CustomerModel(
    id: json['id'] as String,
    name: json['name'] as String,
    email: json['email'] as String?,
    phone: json['phone'] as String?,
    address: json['address'] as String?,
    avatarUrl: json['avatarUrl'] as String?,
    isActive: json['isActive'] as bool? ?? true,
    createdAt: DateTime.parse(json['createdAt'] as String),
  );

  factory CustomerModel.fromProfileJson(Map<String, dynamic> json) {
    final profile = json['profile'] as Map<String, dynamic>;
    final stats   = json['stats']   as Map<String, dynamic>? ?? {};
    return CustomerModel(
      id:               profile['id']    as String,
      name:             profile['name']  as String,
      email:            profile['email'] as String?,
      phone:            profile['phone'] as String?,
      address:          profile['address'] as String?,
      avatarUrl:        profile['avatarUrl'] as String?,
      isActive:         profile['isActive'] as bool? ?? true,
      createdAt:        DateTime.parse(profile['createdAt'] as String),
      totalOrders:      (stats['totalOrders']     as num?)?.toInt()    ?? 0,
      totalSpent:       (stats['totalSpent']      as num?)?.toDouble() ?? 0,
      deliveredOrders:  (stats['deliveredOrders'] as num?)?.toInt()    ?? 0,
      cancelledOrders:  (stats['cancelledOrders'] as num?)?.toInt()    ?? 0,
    );
  }

  String get initials {
    final parts = name.trim().split(' ');
    if (parts.length >= 2) return '${parts[0][0]}${parts[1][0]}'.toUpperCase();
    return name[0].toUpperCase();
  }
}
