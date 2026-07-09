const getDashboardStatsUseCase   = require('../../application/usecases/GetDashboardStatsUseCase');
const getMonthlyRevenueUseCase   = require('../../application/usecases/GetMonthlyRevenueUseCase');
const getOrdersAnalyticsUseCase  = require('../../application/usecases/GetOrdersAnalyticsUseCase');
const getCustomerAnalyticsUseCase = require('../../application/usecases/GetCustomerAnalyticsUseCase');
const exportReportUseCase        = require('../../application/usecases/ExportReportUseCase');
const { sendSuccess }            = require('../../../../core/helpers/response');

class ReportsController {
  async dashboard(req, res, next) {
    try {
      const stats = await getDashboardStatsUseCase.execute();
      sendSuccess(res, stats, 'Dashboard statistics retrieved.');
    } catch (err) { next(err); }
  }

  async monthlyRevenue(req, res, next) {
    try {
      const data = await getMonthlyRevenueUseCase.execute({ year: req.query.year });
      sendSuccess(res, data, 'Monthly revenue retrieved.');
    } catch (err) { next(err); }
  }

  async ordersAnalytics(req, res, next) {
    try {
      const data = await getOrdersAnalyticsUseCase.execute();
      sendSuccess(res, data, 'Orders analytics retrieved.');
    } catch (err) { next(err); }
  }

  async customerAnalytics(req, res, next) {
    try {
      const { months, topLimit } = req.query;
      const data = await getCustomerAnalyticsUseCase.execute({
        months: months ? parseInt(months, 10) : 6,
        topLimit: topLimit ? parseInt(topLimit, 10) : 10,
      });
      sendSuccess(res, data, 'Customer analytics retrieved.');
    } catch (err) { next(err); }
  }

  async export(req, res, next) {
    try {
      const { format } = req.params;
      const { startDate, endDate } = req.query;
      await exportReportUseCase.execute(format, { startDate, endDate }, res);
    } catch (err) { next(err); }
  }
}

module.exports = new ReportsController();
