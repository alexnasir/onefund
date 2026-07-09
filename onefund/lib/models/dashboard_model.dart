class DashboardStats {
  final OrderStats orders;
  final CustomerStats customers;
  final RevenueStats revenue;
  final List<MonthlyRevenue> monthlyRevenue;
  final List<RecentOrder> recentOrders;

  const DashboardStats({
    required this.orders,
    required this.customers,
    required this.revenue,
    required this.monthlyRevenue,
    required this.recentOrders,
  });

  factory DashboardStats.fromJson(Map<String, dynamic> json) {
    final data = json['data'] as Map<String, dynamic>;
    final stats = data['stats'] as Map<String, dynamic>;
    return DashboardStats(
      orders:    OrderStats.fromJson(stats['orders']   as Map<String, dynamic>),
      customers: CustomerStats.fromJson(stats['customers'] as Map<String, dynamic>),
      revenue:   RevenueStats.fromJson(stats['revenue'] as Map<String, dynamic>),
      monthlyRevenue: (data['monthlyRevenue'] as List<dynamic>? ?? [])
          .map((e) => MonthlyRevenue.fromJson(e as Map<String, dynamic>))
          .toList(),
      recentOrders: (data['recentOrders'] as List<dynamic>? ?? [])
          .map((e) => RecentOrder.fromJson(e as Map<String, dynamic>))
          .toList(),
    );
  }
}

class OrderStats {
  final int total, pending, processing, delivered, cancelled;
  const OrderStats({
    required this.total, required this.pending,
    required this.processing, required this.delivered, required this.cancelled,
  });
  factory OrderStats.fromJson(Map<String, dynamic> j) => OrderStats(
    total:      (j['total']      as num).toInt(),
    pending:    (j['pending']    as num).toInt(),
    processing: (j['processing'] as num).toInt(),
    delivered:  (j['delivered']  as num).toInt(),
    cancelled:  (j['cancelled']  as num).toInt(),
  );
}

class CustomerStats {
  final int total, active;
  const CustomerStats({required this.total, required this.active});
  factory CustomerStats.fromJson(Map<String, dynamic> j) => CustomerStats(
    total:  (j['total']  as num).toInt(),
    active: (j['active'] as num).toInt(),
  );
}

class RevenueStats {
  final double thisMonth, lastMonth, total;
  final double growthPercent;
  const RevenueStats({
    required this.thisMonth, required this.lastMonth,
    required this.total,     required this.growthPercent,
  });
  factory RevenueStats.fromJson(Map<String, dynamic> j) => RevenueStats(
    thisMonth:     (j['thisMonth']     as num).toDouble(),
    lastMonth:     (j['lastMonth']     as num).toDouble(),
    total:         (j['total']         as num).toDouble(),
    growthPercent: (j['growthPercent'] as num).toDouble(),
  );
}

class MonthlyRevenue {
  final String month;
  final int orderCount;
  final double revenue;
  const MonthlyRevenue({required this.month, required this.orderCount, required this.revenue});
  factory MonthlyRevenue.fromJson(Map<String, dynamic> j) => MonthlyRevenue(
    month:      j['month']      as String,
    orderCount: (j['orderCount'] as num).toInt(),
    revenue:    (j['revenue']   as num).toDouble(),
  );
}

class RecentOrder {
  final String id, orderNumber, status;
  final double total;
  final String? customerName;
  const RecentOrder({
    required this.id, required this.orderNumber,
    required this.status, required this.total, this.customerName,
  });
  factory RecentOrder.fromJson(Map<String, dynamic> j) => RecentOrder(
    id:          j['id']          as String,
    orderNumber: j['order_number'] as String? ?? j['orderNumber'] as String? ?? '',
    status:      j['status']      as String,
    total:       (j['total']      as num).toDouble(),
    customerName: (j['customer_name'] ?? j['customerName']) as String?,
  );
}
