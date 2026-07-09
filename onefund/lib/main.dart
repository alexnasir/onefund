import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'screens/orders_screen.dart';
import 'screens/customers_screen.dart';
import 'screens/reports_screen.dart';
import 'screens/settings_screen.dart';

void main() {
  runApp(const MyApp());
}

class Activity {
  final String title;
  final String subtitle;
  final IconData icon;

  Activity({required this.title, required this.subtitle, required this.icon});
}

class CategoryItem {
  final IconData icon;
  final String label;
  const CategoryItem({required this.icon, required this.label});
}

class DashboardState extends ChangeNotifier {
  String _searchQuery = '';
  List<Activity> _allActivities = [];
  List<Activity> _activities = [];
  bool _isLoading = true;

  String get searchQuery => _searchQuery;
  List<Activity> get activities => _activities;
  bool get isLoading => _isLoading;

  DashboardState() {
    _fetchActivities();
  }

  Future<void> _fetchActivities() async {
    await Future.delayed(const Duration(seconds: 1));
    _allActivities = [
      Activity(title: "Order #9921", subtitle: "Delivered successfully", icon: Icons.local_shipping),
      Activity(title: "Payment Received", subtitle: "Invoice #442 issued", icon: Icons.payments),
      Activity(title: "New Customer", subtitle: "John Doe registered", icon: Icons.person_add),
      Activity(title: "Refund Processed", subtitle: "Item #882 returned", icon: Icons.refresh),
    ];
    _activities = List.from(_allActivities);
    _isLoading = false;
    notifyListeners();
  }

  final List<CategoryItem> categories = const [
    CategoryItem(icon: Icons.shopping_bag, label: 'Orders'),
    CategoryItem(icon: Icons.people, label: 'Customers'),
    CategoryItem(icon: Icons.analytics, label: 'Reports'),
    CategoryItem(icon: Icons.settings, label: 'Settings'),
  ];

  void updateSearch(String value) {
    _searchQuery = value;
    _activities = _allActivities
        .where((a) => a.title.toLowerCase().contains(value.toLowerCase()))
        .toList();
    notifyListeners();
  }
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider<DashboardState>(
      create: (_) => DashboardState(),
      builder: (context, _) => MaterialApp(
        debugShowCheckedModeBanner: false,
        title: 'Management Dashboard',
        theme: ThemeData(
          useMaterial3: true,
          colorSchemeSeed: Colors.indigo,
        ),
        home: const HomeScreen(),
      ),
    );
  }
}

class HomeScreen extends StatelessWidget {
  const HomeScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Colors.grey.shade50,
      appBar: const PreferredAppBar(),
      body: SafeArea(
        child: SingleChildScrollView(
          padding: const EdgeInsets.all(20),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              const HeaderSection(),
              const SizedBox(height: 24),
              const SearchField(),
              const SizedBox(height: 24),
              const SectionTitle(title: "Categories"),
              const SizedBox(height: 16),
              const CategoryGrid(),
              const SizedBox(height: 24),
              const SectionTitle(title: "Recent Activity"),
              const SizedBox(height: 16),
              const ActivityList(),
            ],
          ),
        ),
      ),
    );
  }
}

class PreferredAppBar extends StatelessWidget implements PreferredSizeWidget {
  const PreferredAppBar({super.key});

  @override
  Size get preferredSize => const Size.fromHeight(kToolbarHeight);

  @override
  Widget build(BuildContext context) {
    return AppBar(
      backgroundColor: Colors.transparent,
      elevation: 0,
      title: const Text("Management", style: TextStyle(fontWeight: FontWeight.w800)),
      actions: [
        IconButton(onPressed: () {}, icon: const Icon(Icons.notifications_outlined)),
        const SizedBox(width: 8),
      ],
    );
  }
}

class HeaderSection extends StatelessWidget {
  const HeaderSection({super.key});

  @override
  Widget build(BuildContext context) {
    return const Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text("Good Morning", style: TextStyle(fontSize: 16, color: Colors.orangeAccent)),
        SizedBox(height: 4),
        Text("Admin Dashboard", style: TextStyle(fontSize: 28, fontWeight: FontWeight.bold)),
      ],
    );
  }
}

class SearchField extends StatelessWidget {
  const SearchField({super.key});

  @override
  Widget build(BuildContext context) {
    return TextField(
      onChanged: (val) => context.read<DashboardState>().updateSearch(val),
      decoration: InputDecoration(
        hintText: "Search activities...",
        prefixIcon: const Icon(Icons.search),
        filled: true,
        fillColor: Colors.white,
        border: OutlineInputBorder(borderRadius: BorderRadius.circular(16), borderSide: BorderSide.none),
      ),
    );
  }
}

class SectionTitle extends StatelessWidget {
  final String title;
  const SectionTitle({super.key, required this.title});

  @override
  Widget build(BuildContext context) {
    return Text(title, style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold));
  }
}

class CategoryGrid extends StatelessWidget {
  const CategoryGrid({super.key});

  @override
  Widget build(BuildContext context) {
    final categories = context.watch<DashboardState>().categories;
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
            onTap: () {
              final routes = [
                const OrdersScreen(),
                const CustomersScreen(),
                const ReportsScreen(),
                const SettingsScreen(),
              ];
              Navigator.push(
                context,
                MaterialPageRoute(builder: (_) => routes[index]),
              );
            },
            child: Column(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                Icon(item.icon, color: Theme.of(context).primaryColor, size: 32),
                const SizedBox(height: 8),
                Text(item.label, style: const TextStyle(fontWeight: FontWeight.w600)),
              ],
            ),
          ),
        );
      },
    );
  }
}

class ActivityList extends StatelessWidget {
  const ActivityList({super.key});

  @override
  Widget build(BuildContext context) {
    final state = context.watch<DashboardState>();
    if (state.isLoading) return const Center(child: CircularProgressIndicator());
    if (state.activities.isEmpty) return const Text("No activities found.");
    
    return ListView.separated(
      shrinkWrap: true,
      physics: const NeverScrollableScrollPhysics(),
      itemCount: state.activities.length,
      separatorBuilder: (_, __) => const SizedBox(height: 12),
      itemBuilder: (context, index) {
        final activity = state.activities[index];
        return ListTile(
          tileColor: Colors.white,
          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
          leading: CircleAvatar(backgroundColor: Colors.indigo.shade50, child: Icon(activity.icon, color: Colors.indigo)),
          title: Text(activity.title, style: const TextStyle(fontWeight: FontWeight.w600)),
          subtitle: Text(activity.subtitle),
          trailing: const Icon(Icons.chevron_right),
        );
      },
    );
  }
}