import '../core/network/api_client.dart';
import '../core/constants/api_constants.dart';
import '../models/customer_model.dart';

class CustomersRepository {
  final _client = ApiClient.instance;

  Future<Map<String, dynamic>> getCustomers({
    int page = 1,
    int limit = 20,
    String? search,
  }) async {
    final query = <String, dynamic>{'page': page, 'limit': limit};
    if (search != null && search.isNotEmpty) query['search'] = search;

    final res = await _client.get(ApiConstants.customers, query: query);
    final data = res['data'] as List<dynamic>;
    final meta = res['meta'] as Map<String, dynamic>? ?? {};
    final pagination = meta['pagination'] as Map<String, dynamic>? ?? meta;
    return {
      'customers': data
          .map((e) => CustomerModel.fromJson(e as Map<String, dynamic>))
          .toList(),
      'total': pagination['total'] ?? 0,
    };
  }

  Future<CustomerModel> getCustomerProfile(String id) async {
    final res = await _client.get(ApiConstants.customerById(id));
    return CustomerModel.fromProfileJson(res['data'] as Map<String, dynamic>);
  }

  Future<CustomerModel> createCustomer({
    required String name,
    String? email,
    String? phone,
  }) async {
    final res = await _client.post(ApiConstants.customers, {
      'name': name,
      if (email != null) 'email': email,
      if (phone != null) 'phone': phone,
    });
    return CustomerModel.fromJson(res['data'] as Map<String, dynamic>);
  }

  Future<void> deleteCustomer(String id) async {
    await _client.delete(ApiConstants.customerById(id));
  }
}
