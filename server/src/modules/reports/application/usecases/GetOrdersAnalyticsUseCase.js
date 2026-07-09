const ReportsDataSource = require('../../data/datasource/ReportsDataSource');

class GetOrdersAnalyticsUseCase {
  async execute() {
    const byStatus = await ReportsDataSource.getOrdersByStatus();
    return byStatus.map((r) => ({
      status: r.status,
      count: parseInt(r.count, 10),
      totalValue: parseFloat(r.total_value) || 0,
    }));
  }
}

module.exports = new GetOrdersAnalyticsUseCase();
