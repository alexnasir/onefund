const getDashboardStatsUseCase  = require('../../../reports/application/usecases/GetDashboardStatsUseCase');
const getMonthlyRevenueUseCase  = require('../../../reports/application/usecases/GetMonthlyRevenueUseCase');
const getOrdersAnalyticsUseCase = require('../../../reports/application/usecases/GetOrdersAnalyticsUseCase');
const orderRepository           = require('../../../orders/data/repositories/OrderRepository');
const { sendSuccess }           = require('../../../../core/helpers/response');

class DashboardController {
  /**
   * GET /api/v1/dashboard
   * Returns stats + recent activity in one request — optimised for the Flutter dashboard screen.
   */
  async index(req, res, next) {
    try {
      const [stats, monthlyRevenue, ordersByStatus, recentOrders] = await Promise.all([
        getDashboardStatsUseCase.execute(),
        getMonthlyRevenueUseCase.execute(),
        getOrdersAnalyticsUseCase.execute(),
        orderRepository.findAll({ page: 1, limit: 5, offset: 0, sortBy: 'created_at', sortDir: 'desc' }),
      ]);

      sendSuccess(res, {
        stats,
        monthlyRevenue,
        ordersByStatus,
        recentOrders,
      }, 'Dashboard data retrieved.');
    } catch (err) { next(err); }
  }
}

module.exports = new DashboardController();
