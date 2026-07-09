const ReportsDataSource = require('../../data/datasource/ReportsDataSource');
const cache = require('../../../../core/cache/redis');
const { CACHE_KEYS } = require('../../../../core/constants');

class GetDashboardStatsUseCase {
  async execute() {
    const cached = await cache.get(CACHE_KEYS.DASHBOARD);
    if (cached) return cached;

    const raw = await ReportsDataSource.getDashboardStats();

    const result = {
      orders: {
        total:      parseInt(raw.orders.total_orders, 10)      || 0,
        pending:    parseInt(raw.orders.pending_orders, 10)    || 0,
        processing: parseInt(raw.orders.processing_orders, 10) || 0,
        delivered:  parseInt(raw.orders.delivered_orders, 10)  || 0,
        cancelled:  parseInt(raw.orders.cancelled_orders, 10)  || 0,
      },
      customers: {
        total:  parseInt(raw.customers.total_customers, 10)  || 0,
        active: parseInt(raw.customers.active_customers, 10) || 0,
      },
      revenue: {
        thisMonth:  raw.revenueThisMonth,
        lastMonth:  raw.revenueLastMonth,
        growthPercent: raw.revenueGrowth,
        total: parseFloat(raw.orders.total_revenue) || 0,
      },
    };

    await cache.set(CACHE_KEYS.DASHBOARD, result, 300); // 5 min TTL
    return result;
  }
}

module.exports = new GetDashboardStatsUseCase();
