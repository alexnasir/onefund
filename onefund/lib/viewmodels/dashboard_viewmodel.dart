import 'package:flutter/material.dart';
import '../models/dashboard_model.dart';
import '../repositories/dashboard_repository.dart';

enum ViewState { idle, loading, loaded, error }

class DashboardViewModel extends ChangeNotifier {
  final DashboardRepository _repo;

  DashboardViewModel({DashboardRepository? repo})
      : _repo = repo ?? DashboardRepository();

  ViewState _state = ViewState.idle;
  DashboardStats? _stats;
  String? _error;

  ViewState get state => _state;
  DashboardStats? get stats => _stats;
  String? get error => _error;
  bool get isLoading => _state == ViewState.loading;

  Future<void> load() async {
    _state = ViewState.loading;
    _error = null;
    notifyListeners();
    try {
      _stats = await _repo.getDashboard();
      _state = ViewState.loaded;
    } catch (e) {
      _error = _friendly(e);
      _state = ViewState.error;
    }
    notifyListeners();
  }

  Future<void> refresh() => load();

  String _friendly(Object e) =>
      e.toString().contains('SocketException')
          ? 'No internet connection.'
          : e.toString().replaceFirst('Exception:', '').trim();
}
