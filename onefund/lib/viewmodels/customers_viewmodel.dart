import 'package:flutter/material.dart';
import '../models/customer_model.dart';
import '../repositories/customers_repository.dart';

class CustomersViewModel extends ChangeNotifier {
  final CustomersRepository _repo;

  CustomersViewModel({CustomersRepository? repo})
      : _repo = repo ?? CustomersRepository();

  List<CustomerModel> _customers = [];
  bool _isLoading = false;
  String? _error;
  String _searchQuery = '';
  int _total = 0;

  List<CustomerModel> get customers => _customers;
  bool get isLoading => _isLoading;
  String? get error => _error;
  int get total => _total;

  Future<void> load({bool reset = false}) async {
    if (reset) _customers = [];
    _isLoading = true;
    _error = null;
    notifyListeners();
    try {
      final result = await _repo.getCustomers(search: _searchQuery.isEmpty ? null : _searchQuery);
      _customers = result['customers'] as List<CustomerModel>;
      _total = result['total'] as int;
    } catch (e) {
      _error = e.toString().replaceFirst('Exception:', '').trim();
    }
    _isLoading = false;
    notifyListeners();
  }

  void setSearch(String q) {
    _searchQuery = q;
    load(reset: true);
  }

  Future<void> refresh() => load(reset: true);

  Future<bool> deleteCustomer(String id) async {
    try {
      await _repo.deleteCustomer(id);
      _customers.removeWhere((c) => c.id == id);
      notifyListeners();
      return true;
    } catch (_) {
      return false;
    }
  }
}
