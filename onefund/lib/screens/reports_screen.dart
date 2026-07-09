import 'package:flutter/material.dart';

class ReportsScreen extends StatelessWidget {
  const ReportsScreen({super.key});

  static const List<Map<String, dynamic>> _stats = [
    {'label': 'Total Revenue', 'value': 'KES 284,500', 'icon': Icons.attach_money, 'color': Colors.green, 'change': '+12%'},
    {'label': 'Total Orders', 'value': '1,284', 'icon': Icons.shopping_bag, 'color': Colors.indigo, 'change': '+8%'},
    {'label': 'New Customers', 'value': '342', 'icon': Icons.people, 'color': Colors.orange, 'change': '+5%'},
    {'label': 'Refunds', 'value': 'KES 12,200', 'icon': Icons.refresh, 'color': Colors.red, 'change': '-2%'},
  ];

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Colors.grey.shade50,
      appBar: AppBar(
        title: const Text('Reports', style: TextStyle(fontWeight: FontWeight.w800)),
        backgroundColor: Colors.transparent,
        elevation: 0,
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(20),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            const Text('Overview',
                style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
            const SizedBox(height: 16),
            GridView.builder(
              shrinkWrap: true,
              physics: const NeverScrollableScrollPhysics(),
              itemCount: _stats.length,
              gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
                crossAxisCount: 2,
                mainAxisSpacing: 12,
                crossAxisSpacing: 12,
                childAspectRatio: 1.4,
              ),
              itemBuilder: (context, index) {
                final stat = _stats[index];
                final color = stat['color'] as Color;
                return Container(
                  padding: const EdgeInsets.all(16),
                  decoration: BoxDecoration(
                    color: Colors.white,
                    borderRadius: BorderRadius.circular(16),
                  ),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Row(
                        mainAxisAlignment: MainAxisAlignment.spaceBetween,
                        children: [
                          CircleAvatar(
                            radius: 18,
                            backgroundColor: color.withOpacity(0.1),
                            child: Icon(stat['icon'] as IconData,
                                color: color, size: 18),
                          ),
                          Container(
                            padding: const EdgeInsets.symmetric(
                                horizontal: 6, vertical: 2),
                            decoration: BoxDecoration(
                              color: (stat['change'] as String).startsWith('+')
                                  ? Colors.green.shade50
                                  : Colors.red.shade50,
                              borderRadius: BorderRadius.circular(6),
                            ),
                            child: Text(
                              stat['change'] as String,
                              style: TextStyle(
                                fontSize: 11,
                                fontWeight: FontWeight.w600,
                                color: (stat['change'] as String).startsWith('+')
                                    ? Colors.green
                                    : Colors.red,
                              ),
                            ),
                          ),
                        ],
                      ),
                      Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(stat['value'] as String,
                              style: const TextStyle(
                                  fontSize: 16, fontWeight: FontWeight.w800)),
                          const SizedBox(height: 2),
                          Text(stat['label'] as String,
                              style: TextStyle(
                                  color: Colors.grey.shade500, fontSize: 11)),
                        ],
                      ),
                    ],
                  ),
                );
              },
            ),
            const SizedBox(height: 24),
            const Text('Monthly Summary',
                style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
            const SizedBox(height: 16),
            _MonthlyBar(month: 'Jan', value: 0.4, amount: 'KES 48k'),
            const SizedBox(height: 8),
            _MonthlyBar(month: 'Feb', value: 0.6, amount: 'KES 72k'),
            const SizedBox(height: 8),
            _MonthlyBar(month: 'Mar', value: 0.75, amount: 'KES 90k'),
            const SizedBox(height: 8),
            _MonthlyBar(month: 'Apr', value: 0.55, amount: 'KES 66k'),
            const SizedBox(height: 8),
            _MonthlyBar(month: 'May', value: 0.9, amount: 'KES 108k'),
            const SizedBox(height: 8),
            _MonthlyBar(month: 'Jun', value: 0.7, amount: 'KES 84k'),
          ],
        ),
      ),
    );
  }
}

class _MonthlyBar extends StatelessWidget {
  final String month;
  final double value;
  final String amount;

  const _MonthlyBar(
      {required this.month, required this.value, required this.amount});

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
      decoration: BoxDecoration(
          color: Colors.white, borderRadius: BorderRadius.circular(12)),
      child: Row(
        children: [
          SizedBox(
              width: 32,
              child: Text(month,
                  style: TextStyle(
                      color: Colors.grey.shade600,
                      fontWeight: FontWeight.w600,
                      fontSize: 13))),
          const SizedBox(width: 12),
          Expanded(
            child: ClipRRect(
              borderRadius: BorderRadius.circular(6),
              child: LinearProgressIndicator(
                value: value,
                minHeight: 10,
                backgroundColor: Colors.indigo.shade50,
                valueColor: const AlwaysStoppedAnimation<Color>(Colors.indigo),
              ),
            ),
          ),
          const SizedBox(width: 12),
          Text(amount,
              style: const TextStyle(
                  fontWeight: FontWeight.w700, fontSize: 13)),
        ],
      ),
    );
  }
}
