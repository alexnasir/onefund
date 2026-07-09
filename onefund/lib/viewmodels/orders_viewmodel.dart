import 'package:flutter/material.dart';
import '../models/order_model.dart';
import '../repositories/orders_repository.dart';

class OrdersViewModel extends ChangeNotifier {
  final OrdersRepository _repo;

  OrdersViewModel({OrdersRepository? repo})
      : _repo = repo ?? OrdersRepository();

  List<OrderModel> _orders = [];
  bool _isLoading = false;
  bool _hasMore = true;
  String? _error;
  int _page = 1;
  String? _statusFilter;
  String _searchQuery = '';

  List<OrderModel> get orders => _orders;
  bool get isLoading => _isLoading;
  bool get hasMore => _hasMore;
  String? get error => _error;
  String? get statusFilter => _statusFilter;

  Future<void> load({bool reset = false}) async {
    if (_isLoading) return;
    if (reset) {
      _page = 1;
      _orders = [];
      _hasMore = true;
    }
    if (!_hasMore) return;

    _isLoading = true;
    _error = null;
    notifyListeners();

    try {
      final result = await _repo.getOrders(
        page: _page,
        status: _statusFilter,
        search: _searchQuery,
      );
      final fetched = result['orders'] as List<OrderModel>;
      final totalPages = result['totalPages'] as int;
      _orders.addAll(fetched);
      _hasMore = _page < totalPages;
      _page++;
    } catch (e) {
      _error = e.toString().replaceFirst('Exception:', '').trim();
    }

    _isLoading = false;
    notifyListeners();
  }

  void setFilter(String? status) {
    _statusFilter = status;
    load(reset: true);
  }

  void setSearch(String q) {
    _searchQuery = q;
    load(reset: true);
  }

  Future<void> refresh() => load(reset: true);

  Future<bool> updateStatus(String id, String status) async {
    try {
      final updated = await _repo.updateOrderStatus(id, status);
      final idx = _orders.indexWhere((o) => o.id == id);
      if (idx != -1) {
        _orders[idx] = updated;
        notifyListeners();
      }
      return true;
    } catch (_) {
      return false;
    }
  }

  Future<bool> deleteOrder(String id) async {
    try {
      await _repo.deleteOrder(id);
      _orders.removeWhere((o) => o.id == id);
      notifyListeners();
      return true;
    } catch (_) {
      return false;
    }
  }
}
