import '../core/network/api_client.dart';
import '../core/constants/api_constants.dart';
import '../models/dashboard_model.dart';

class ReportsRepository {
  final _client = ApiClient.instance;

  Future<List<MonthlyRevenue>> getMonthlyRevenue({int? year}) async {
    final query = year != null ? {'year': year} : null;
    final res = await _client.get(
      ApiConstants.reportsMonthlyRevenue,
      query: query?.map((k, v) => MapEntry(k, v)),
    );
    final data = res['data'] as List<dynamic>;
    return data.map((e) => MonthlyRevenue.fromJson(e as Map<String, dynamic>)).toList();
  }

  Future<List<Map<String, dynamic>>> getOrdersAnalytics() async {
    final res = await _client.get(ApiConstants.reportsOrdersAnalytics);
    return (res['data'] as List<dynamic>)
        .map((e) => e as Map<String, dynamic>)
        .toList();
  }

  Future<Map<String, dynamic>> getCustomerAnalytics() async {
    final res = await _client.get(ApiConstants.reportsCustomerAnalytics);
    return res['data'] as Map<String, dynamic>;
  }
}
