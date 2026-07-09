const ReportsDataSource = require('../../data/datasource/ReportsDataSource');

class GetCustomerAnalyticsUseCase {
  async execute({ months = 6, topLimit = 10 } = {}) {
    const [growth, topCustomers] = await Promise.all([
      ReportsDataSource.getCustomerGrowth(months),
      ReportsDataSource.getTopCustomers(topLimit),
    ]);

    return {
      growth: growth.map((r) => ({
        period: r.period,
        newCustomers: parseInt(r.new_customers, 10),
      })),
      topCustomers: topCustomers.map((r) => ({
        id: r.id,
        name: r.name,
        email: r.email,
        orderCount: parseInt(r.order_count, 10),
        totalSpent: parseFloat(r.total_spent) || 0,
      })),
    };
  }
}

module.exports = new GetCustomerAnalyticsUseCase();
