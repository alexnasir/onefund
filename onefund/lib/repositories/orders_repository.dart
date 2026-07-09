import '../core/network/api_client.dart';
import '../core/constants/api_constants.dart';
import '../models/order_model.dart';

class OrdersRepository {
  final _client = ApiClient.instance;

  Future<Map<String, dynamic>> getOrders({
    int page = 1,
    int limit = 20,
    String? status,
    String? search,
  }) async {
    final query = <String, dynamic>{'page': page, 'limit': limit};
    if (status != null && status != 'all') query['status'] = status;
    if (search != null && search.isNotEmpty) query['search'] = search;

    final res = await _client.get(ApiConstants.orders, query: query);
    final data = res['data'] as List<dynamic>;
    final meta = res['meta'] as Map<String, dynamic>? ?? {};
    final pagination = meta['pagination'] as Map<String, dynamic>? ?? meta;
    return {
      'orders': data.map((e) => OrderModel.fromJson(e as Map<String, dynamic>)).toList(),
      'total': pagination['total'] ?? 0,
      'totalPages': pagination['totalPages'] ?? 1,
    };
  }

  Future<OrderModel> getOrderById(String id) async {
    final res = await _client.get(ApiConstants.orderById(id));
    return OrderModel.fromJson(res['data'] as Map<String, dynamic>);
  }

  Future<OrderModel> updateOrderStatus(String id, String status) async {
    final res = await _client.put(ApiConstants.orderById(id), {'status': status});
    return OrderModel.fromJson(res['data'] as Map<String, dynamic>);
  }

  Future<void> deleteOrder(String id) async {
    await _client.delete(ApiConstants.orderById(id));
  }
}
