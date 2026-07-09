import '../core/network/api_client.dart';
import '../core/constants/api_constants.dart';
import '../models/dashboard_model.dart';

class DashboardRepository {
  final _client = ApiClient.instance;

  Future<DashboardStats> getDashboard() async {
    final res = await _client.get(ApiConstants.dashboard);
    return DashboardStats.fromJson(res);
  }
}
