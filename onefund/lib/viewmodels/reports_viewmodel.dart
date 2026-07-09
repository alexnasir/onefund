import 'package:flutter/material.dart';
import '../models/dashboard_model.dart';
import '../repositories/reports_repository.dart';

class ReportsViewModel extends ChangeNotifier {
  final ReportsRepository _repo;

  ReportsViewModel({ReportsRepository? repo})
      : _repo = repo ?? ReportsRepository();

  List<MonthlyRevenue> _monthly = [];
  List<Map<String, dynamic>> _ordersByStatus = [];
  Map<String, dynamic> _customerAnalytics = {};
  bool _isLoading = false;
  String? _error;

  List<MonthlyRevenue> get monthly => _monthly;
  List<Map<String, dynamic>> get ordersByStatus => _ordersByStatus;
  Map<String, dynamic> get customerAnalytics => _customerAnalytics;
  bool get isLoading => _isLoading;
  String? get error => _error;

  double get maxRevenue => _monthly.isEmpty
      ? 1
      : _monthly.map((m) => m.revenue).reduce((a, b) => a > b ? a : b);

  Future<void> load() async {
    _isLoading = true;
    _error = null;
    notifyListeners();
    try {
      final results = await Future.wait([
        _repo.getMonthlyRevenue(),
        _repo.getOrdersAnalytics(),
        _repo.getCustomerAnalytics(),
      ]);
      _monthly          = results[0] as List<MonthlyRevenue>;
      _ordersByStatus   = results[1] as List<Map<String, dynamic>>;
      _customerAnalytics = results[2] as Map<String, dynamic>;
    } catch (e) {
      _error = e.toString().replaceFirst('Exception:', '').trim();
    }
    _isLoading = false;
    notifyListeners();
  }

  Future<void> refresh() => load();
}
