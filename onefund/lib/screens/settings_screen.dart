import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../viewmodels/settings_viewmodel.dart';
import '../viewmodels/auth_viewmodel.dart';

class SettingsScreen extends StatelessWidget {
  const SettingsScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider(
      create: (_) => SettingsViewModel()..load(),
      child: const _SettingsBody(),
    );
  }
}

class _SettingsBody extends StatelessWidget {
  const _SettingsBody();

  @override
  Widget build(BuildContext context) {
    final vm = context.watch<SettingsViewModel>();

    // Show feedback snackbars
    WidgetsBinding.instance.addPostFrameCallback((_) {
      if (vm.successMessage != null) {
        ScaffoldMessenger.of(context)
          ..clearSnackBars()
          ..showSnackBar(SnackBar(
              content: Text(vm.successMessage!),
              backgroundColor: Colors.green));
        vm.clearMessages();
      } else if (vm.error != null) {
        ScaffoldMessenger.of(context)
          ..clearSnackBars()
          ..showSnackBar(SnackBar(
              content: Text(vm.error!),
              backgroundColor: Colors.red.shade600));
        vm.clearMessages();
      }
    });

    return Scaffold(
      backgroundColor: Colors.grey.shade50,
      appBar: AppBar(
        title: const Text('Settings', style: TextStyle(fontWeight: FontWeight.w800)),
        backgroundColor: Colors.transparent,
        elevation: 0,
      ),
      body: vm.isLoading
          ? const Center(child: CircularProgressIndicator())
          : SingleChildScrollView(
              padding: const EdgeInsets.all(20),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  // Profile card
                  _ProfileCard(vm: vm),

                  const SizedBox(height: 24),
                  const Text('Preferences',
                      style: TextStyle(
                          fontSize: 18, fontWeight: FontWeight.bold)),
                  const SizedBox(height: 12),

                  _SwitchTile(
                    icon: Icons.notifications_outlined,
                    label: 'Push Notifications',
                    value: vm.pushEnabled,
                    onChanged: (v) => vm.updateNotification('pushEnabled', v),
                  ),
                  const SizedBox(height: 8),
                  _SwitchTile(
                    icon: Icons.email_outlined,
                    label: 'Email Alerts',
                    value: vm.emailEnabled,
                    onChanged: (v) => vm.updateNotification('emailEnabled', v),
                  ),
                  const SizedBox(height: 8),
                  _SwitchTile(
                    icon: Icons.sms_outlined,
                    label: 'SMS Alerts',
                    value: vm.smsEnabled,
                    onChanged: (v) => vm.updateNotification('smsEnabled', v),
                  ),

                  const SizedBox(height: 24),
                  const Text('Account',
                      style: TextStyle(
                          fontSize: 18, fontWeight: FontWeight.bold)),
                  const SizedBox(height: 12),

                  _ActionTile(
                    icon: Icons.lock_outline,
                    label: 'Change Password',
                    onTap: () => _showChangePasswordDialog(context, vm),
                  ),
                  const SizedBox(height: 8),
                  _ActionTile(
                    icon: Icons.logout,
                    label: 'Sign Out',
                    iconColor: Colors.red,
                    labelColor: Colors.red,
                    onTap: () async {
                      await context.read<AuthViewModel>().logout();
                    },
                  ),
                ],
              ),
            ),
    );
  }

  void _showChangePasswordDialog(BuildContext context, SettingsViewModel vm) {
    final currentCtrl = TextEditingController();
    final newCtrl     = TextEditingController();
    final formKey     = GlobalKey<FormState>();

    showDialog(
      context: context,
      builder: (_) => AlertDialog(
        title: const Text('Change Password'),
        content: Form(
          key: formKey,
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              TextFormField(
                controller: currentCtrl,
                obscureText: true,
                decoration: const InputDecoration(labelText: 'Current password'),
                validator: (v) => (v == null || v.isEmpty) ? 'Required' : null,
              ),
              const SizedBox(height: 12),
              TextFormField(
                controller: newCtrl,
                obscureText: true,
                decoration: const InputDecoration(labelText: 'New password'),
                validator: (v) => (v != null && v.length >= 8) ? null
                    : 'At least 8 characters',
              ),
            ],
          ),
        ),
        actions: [
          TextButton(
              onPressed: () => Navigator.pop(context),
              child: const Text('Cancel')),
          FilledButton(
            onPressed: () async {
              if (!formKey.currentState!.validate()) return;
              Navigator.pop(context);
              await vm.changePassword(currentCtrl.text, newCtrl.text);
            },
            child: const Text('Change'),
          ),
        ],
      ),
    );
  }
}

class _ProfileCard extends StatelessWidget {
  final SettingsViewModel vm;
  const _ProfileCard({required this.vm});

  @override
  Widget build(BuildContext context) {
    final user = vm.user;
    return Container(
      padding: const EdgeInsets.all(20),
      decoration: BoxDecoration(
          color: Colors.white, borderRadius: BorderRadius.circular(16)),
      child: Row(
        children: [
          CircleAvatar(
            radius: 28,
            backgroundColor: Colors.indigo,
            child: Text(
              user != null && user.name.isNotEmpty
                  ? user.name[0].toUpperCase()
                  : 'A',
              style: const TextStyle(
                  color: Colors.white,
                  fontSize: 22,
                  fontWeight: FontWeight.bold),
            ),
          ),
          const SizedBox(width: 16),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(user?.name ?? '—',
                    style: const TextStyle(
                        fontSize: 16, fontWeight: FontWeight.w700)),
                const SizedBox(height: 2),
                Text(user?.email ?? '—',
                    style: TextStyle(
                        color: Colors.grey.shade500, fontSize: 13)),
                if (user?.role != null)
                  Text(user!.role!,
                      style: TextStyle(
                          color: Colors.indigo.shade400,
                          fontSize: 11,
                          fontWeight: FontWeight.w600)),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _SwitchTile extends StatelessWidget {
  final IconData icon;
  final String label;
  final bool value;
  final ValueChanged<bool> onChanged;
  const _SwitchTile({
    required this.icon,
    required this.label,
    required this.value,
    required this.onChanged,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: BoxDecoration(
          color: Colors.white, borderRadius: BorderRadius.circular(12)),
      child: SwitchListTile(
        secondary: Icon(icon, color: Colors.indigo),
        title: Text(label, style: const TextStyle(fontWeight: FontWeight.w500)),
        value: value,
        onChanged: onChanged,
        activeColor: Colors.indigo,
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
      ),
    );
  }
}

class _ActionTile extends StatelessWidget {
  final IconData icon;
  final String label;
  final VoidCallback onTap;
  final Color? iconColor;
  final Color? labelColor;
  const _ActionTile({
    required this.icon,
    required this.label,
    required this.onTap,
    this.iconColor,
    this.labelColor,
  });

  @override
  Widget build(BuildContext context) {
    return Material(
      color: Colors.white,
      borderRadius: BorderRadius.circular(12),
      child: InkWell(
        borderRadius: BorderRadius.circular(12),
        onTap: onTap,
        child: Padding(
          padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
          child: Row(
            children: [
              Icon(icon, color: iconColor ?? Colors.indigo, size: 22),
              const SizedBox(width: 14),
              Expanded(
                child: Text(label,
                    style: TextStyle(
                        fontWeight: FontWeight.w500,
                        color: labelColor ?? Colors.black87)),
              ),
              Icon(Icons.chevron_right,
                  color: labelColor ?? Colors.grey.shade400),
            ],
          ),
        ),
      ),
    );
  }
}
