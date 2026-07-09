import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'viewmodels/auth_viewmodel.dart';
import 'viewmodels/dashboard_viewmodel.dart';
import 'screens/login_screen.dart';
import 'screens/orders_screen.dart';
import 'screens/customers_screen.dart';
import 'screens/reports_screen.dart';
import 'screens/settings_screen.dart';
import 'models/dashboard_model.dart';

void main() {
  WidgetsFlutterBinding.ensureInitialized();

  // Suppress the non-fatal Flutter web engine ViewInsets assertion
  // triggered by browser resize before the keyboard insets are initialised.
  final originalOnError = FlutterError.onError;
  FlutterError.onError = (FlutterErrorDetails details) {
    if (details.exception.toString().contains('ViewInsets cannot be negative')) {
      return; // swallow silently
    }
    originalOnError?.call(details);
  };

  runApp(
    ChangeNotifierProvider(
      create: (_) => AuthViewModel()..init(),
      child: const MyApp(),
    ),
  );
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      debugShowCheckedModeBanner: false,
      title: 'OneFund',
      theme: ThemeData(
        useMaterial3: true,
        colorSchemeSeed: Colors.indigo,
      ),
      home: const _AuthGate(),
    );
  }
}

/// Routes to LoginScreen or HomeScreen based on auth state.
class _AuthGate extends StatelessWidget {
  const _AuthGate();

  @override
  Widget build(BuildContext context) {
    final status = context.watch<AuthViewModel>().status;

    switch (status) {
      case AuthStatus.initial:
      case AuthStatus.loading:
        return const Scaffold(
          body: Center(child: CircularProgressIndicator()),
        );
      case AuthStatus.authenticated:
        return const HomeScreen();
      case AuthStatus.unauthenticated:
      case AuthStatus.error:
        return const LoginScreen();
    }
  }
}

// ─── Home / Dashboard ─────────────────────────────────────────────────────────

class HomeScreen extends StatelessWidget {
  const HomeScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider(
      create: (_) => DashboardViewModel()..load(),
      child: const _HomeBody(),
    );
  }
}

class _HomeBody extends StatelessWidget {
  const _HomeBody();

  static const _categories = [
    _CategoryItem(icon: Icons.shopping_bag, label: 'Orders'),
    _CategoryItem(icon: Icons.people, label: 'Customers'),
    _CategoryItem(icon: Icons.analytics, label: 'Reports'),
    _CategoryItem(icon: Icons.settings, label: 'Settings'),
  ];

  @override
  Widget build(BuildContext context) {
    final vm   = context.watch<DashboardViewModel>();
    final auth = context.watch<AuthViewModel>();

    return Scaffold(
      backgroundColor: Colors.grey.shade50,
      appBar: AppBar(
        backgroundColor: Colors.transparent,
        elevation: 0,
        title: const Text('Management',
            style: TextStyle(fontWeight: FontWeight.w800)),
        actions: [
          IconButton(
              icon: const Icon(Icons.refresh),
              onPressed: vm.refresh),
          IconButton(
              icon: const Icon(Icons.notifications_outlined),
              onPressed: () {}),
          const SizedBox(width: 8),
        ],
      ),
      body: SafeArea(
        child: RefreshIndicator(
          onRefresh: vm.refresh,
          child: SingleChildScrollView(
            physics: const AlwaysScrollableScrollPhysics(),
            padding: const EdgeInsets.all(20),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                // Greeting
                Text('Good day,',
                    style: TextStyle(
                        fontSize: 16, color: Colors.orange.shade400)),
                const SizedBox(height: 4),
                Text(auth.user?.name ?? 'Admin',
                    style: const TextStyle(
                        fontSize: 28, fontWeight: FontWeight.bold)),

                const SizedBox(height: 24),

                // Stats cards
                if (vm.isLoading)
                  const Center(child: CircularProgressIndicator())
                else if (vm.error != null)
                  Container(
                    padding: const EdgeInsets.all(16),
                    decoration: BoxDecoration(
                        color: Colors.red.shade50,
                        borderRadius: BorderRadius.circular(12)),
                    child: Row(children: [
                      const Icon(Icons.wifi_off, color: Colors.red),
                      const SizedBox(width: 12),
                      Expanded(
                          child: Text(vm.error!,
                              style: const TextStyle(color: Colors.red))),
                      TextButton(
                          onPressed: vm.refresh,
                          child: const Text('Retry')),
                    ]),
                  )
                else if (vm.stats != null) ...[
                  _StatsGrid(stats: vm.stats!),
                ],

                const SizedBox(height: 24),
                const Text('Categories',
                    style: TextStyle(
                        fontSize: 18, fontWeight: FontWeight.bold)),
                const SizedBox(height: 16),
                _CategoryGrid(categories: _categories),

                if (vm.stats != null &&
                    vm.stats!.recentOrders.isNotEmpty) ...[
                  const SizedBox(height: 24),
                  const Text('Recent Orders',
                      style: TextStyle(
                          fontSize: 18, fontWeight: FontWeight.bold)),
                  const SizedBox(height: 12),
                  _RecentOrdersList(orders: vm.stats!.recentOrders),
                ],
              ],
            ),
          ),
        ),
      ),
    );
  }
}

// ─── Stats grid ───────────────────────────────────────────────────────────────

class _StatsGrid extends StatelessWidget {
  final DashboardStats stats;
  const _StatsGrid({required this.stats});

  @override
  Widget build(BuildContext context) {
    final items = [
      _StatItem('Total Orders',   '${stats.orders.total}',
          Icons.shopping_bag, Colors.indigo),
      _StatItem('Revenue',
          'KES ${(stats.revenue.total / 1000).toStringAsFixed(1)}k',
          Icons.attach_money, Colors.green),
      _StatItem('Customers',      '${stats.customers.total}',
          Icons.people, Colors.orange),
      _StatItem('Growth',
          '${stats.revenue.growthPercent > 0 ? '+' : ''}${stats.revenue.growthPercent.toStringAsFixed(1)}%',
          Icons.trending_up,
          stats.revenue.growthPercent >= 0 ? Colors.green : Colors.red),
    ];

    return GridView.count(
      shrinkWrap: true,
      physics: const NeverScrollableScrollPhysics(),
      crossAxisCount: 2,
      mainAxisSpacing: 12,
      crossAxisSpacing: 12,
      childAspectRatio: 1.5,
      children: items.map((i) => _StatCard(item: i)).toList(),
    );
  }
}

class _StatItem {
  final String label, value;
  final IconData icon;
  final Color color;
  const _StatItem(this.label, this.value, this.icon, this.color);
}

class _StatCard extends StatelessWidget {
  final _StatItem item;
  const _StatCard({required this.item});

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
          color: Colors.white, borderRadius: BorderRadius.circular(16)),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          CircleAvatar(
            radius: 18,
            backgroundColor: item.color.withOpacity(0.1),
            child: Icon(item.icon, color: item.color, size: 18),
          ),
          Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(item.value,
                  style: const TextStyle(
                      fontSize: 18, fontWeight: FontWeight.w800)),
              Text(item.label,
                  style: TextStyle(
                      color: Colors.grey.shade500, fontSize: 11)),
            ],
          ),
        ],
      ),
    );
  }
}

// ─── Category grid ────────────────────────────────────────────────────────────

class _CategoryItem {
  final IconData icon;
  final String label;
  const _CategoryItem({required this.icon, required this.label});
}

class _CategoryGrid extends StatelessWidget {
  final List<_CategoryItem> categories;
  const _CategoryGrid({required this.categories});

  static Widget _screenForIndex(int index) {
    switch (index) {
      case 0: return const OrdersScreen();
      case 1: return const CustomersScreen();
      case 2: return const ReportsScreen();
      case 3: return const SettingsScreen();
      default: return const SizedBox.shrink();
    }
  }

  @override
  Widget build(BuildContext context) {
    return GridView.builder(
      shrinkWrap: true,
      physics: const NeverScrollableScrollPhysics(),
      itemCount: categories.length,
      gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
        crossAxisCount: 2,
        mainAxisSpacing: 12,
        crossAxisSpacing: 12,
        childAspectRatio: 1.5,
      ),
      itemBuilder: (context, index) {
        final item = categories[index];
        return Material(
          color: Colors.white,
          borderRadius: BorderRadius.circular(16),
          child: InkWell(
            borderRadius: BorderRadius.circular(16),
            onTap: () => Navigator.push(
              context,
              MaterialPageRoute(builder: (_) => _screenForIndex(index)),
            ),
            child: Column(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                Icon(item.icon,
                    color: Theme.of(context).primaryColor, size: 32),
                const SizedBox(height: 8),
                Text(item.label,
                    style: const TextStyle(fontWeight: FontWeight.w600)),
              ],
            ),
          ),
        );
      },
    );
  }
}

// ─── Recent orders ────────────────────────────────────────────────────────────

class _RecentOrdersList extends StatelessWidget {
  final List<RecentOrder> orders;
  const _RecentOrdersList({required this.orders});

  Color _statusColor(String s) {
    switch (s) {
      case 'delivered':  return Colors.green;
      case 'processing': return Colors.blue;
      case 'cancelled':  return Colors.red;
      default:           return Colors.orange;
    }
  }

  @override
  Widget build(BuildContext context) {
    return ListView.separated(
      shrinkWrap: true,
      physics: const NeverScrollableScrollPhysics(),
      itemCount: orders.length,
      separatorBuilder: (_, __) => const SizedBox(height: 10),
      itemBuilder: (_, i) {
        final o = orders[i];
        final color = _statusColor(o.status);
        return Material(
          color: Colors.white,
          borderRadius: BorderRadius.circular(16),
          child: ListTile(
            shape: RoundedRectangleBorder(
                borderRadius: BorderRadius.circular(16)),
            leading: CircleAvatar(
              backgroundColor: Colors.indigo.shade50,
              child: const Icon(Icons.receipt_long, color: Colors.indigo),
            ),
            title: Text(o.orderNumber,
                style: const TextStyle(fontWeight: FontWeight.w600)),
            subtitle: Text(o.customerName ?? 'Unknown'),
            trailing: Column(
              mainAxisAlignment: MainAxisAlignment.center,
              crossAxisAlignment: CrossAxisAlignment.end,
              children: [
                Text('KES ${o.total.toStringAsFixed(0)}',
                    style: const TextStyle(fontWeight: FontWeight.w700)),
                Container(
                  padding:
                      const EdgeInsets.symmetric(horizontal: 6, vertical: 1),
                  decoration: BoxDecoration(
                      color: color.withOpacity(0.1),
                      borderRadius: BorderRadius.circular(6)),
                  child: Text(
                    o.status[0].toUpperCase() + o.status.substring(1),
                    style: TextStyle(
                        color: color,
                        fontSize: 10,
                        fontWeight: FontWeight.w600),
                  ),
                ),
              ],
            ),
          ),
        );
      },
    );
  }
}
