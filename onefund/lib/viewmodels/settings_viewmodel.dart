import 'package:flutter/material.dart';
import '../models/user_model.dart';
import '../repositories/settings_repository.dart';

class SettingsViewModel extends ChangeNotifier {
  final SettingsRepository _repo;

  SettingsViewModel({SettingsRepository? repo})
      : _repo = repo ?? SettingsRepository();

  UserModel? _user;
  Map<String, dynamic> _notifications = {};
  bool _isLoading = false;
  bool _isSaving = false;
  String? _error;
  String? _successMessage;

  UserModel? get user => _user;
  Map<String, dynamic> get notifications => _notifications;
  bool get isLoading => _isLoading;
  bool get isSaving => _isSaving;
  String? get error => _error;
  String? get successMessage => _successMessage;

  bool get pushEnabled   => _notifications['pushEnabled']  as bool? ?? true;
  bool get emailEnabled  => _notifications['emailEnabled'] as bool? ?? true;
  bool get smsEnabled    => _notifications['smsEnabled']   as bool? ?? false;

  Future<void> load() async {
    _isLoading = true;
    notifyListeners();
    try {
      final results = await Future.wait([
        _repo.getProfile(),
        _repo.getNotifications(),
      ]);
      _user          = results[0] as UserModel;
      _notifications = results[1] as Map<String, dynamic>;
    } catch (e) {
      _error = e.toString().replaceFirst('Exception:', '').trim();
    }
    _isLoading = false;
    notifyListeners();
  }

  Future<bool> updateProfile({String? name}) async {
    _isSaving = true;
    _error = null;
    _successMessage = null;
    notifyListeners();
    try {
      _user = await _repo.updateProfile(name: name);
      _successMessage = 'Profile updated successfully.';
      _isSaving = false;
      notifyListeners();
      return true;
    } catch (e) {
      _error = e.toString().replaceFirst('Exception:', '').trim();
      _isSaving = false;
      notifyListeners();
      return false;
    }
  }

  Future<bool> updateNotification(String key, bool value) async {
    _notifications[key] = value;
    notifyListeners();
    try {
      _notifications = await _repo.updateNotifications(_notifications);
      return true;
    } catch (_) {
      return false;
    }
  }

  Future<bool> changePassword(String current, String next) async {
    _isSaving = true;
    _error = null;
    _successMessage = null;
    notifyListeners();
    try {
      await _repo.changePassword(current, next);
      _successMessage = 'Password changed successfully.';
      _isSaving = false;
      notifyListeners();
      return true;
    } catch (e) {
      _error = e.toString().replaceFirst('Exception:', '').trim();
      _isSaving = false;
      notifyListeners();
      return false;
    }
  }

  void clearMessages() {
    _error = null;
    _successMessage = null;
    notifyListeners();
  }
}
