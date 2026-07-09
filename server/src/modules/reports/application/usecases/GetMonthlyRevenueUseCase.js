const ReportsDataSource = require('../../data/datasource/ReportsDataSource');
const cache = require('../../../../core/cache/redis');

class GetMonthlyRevenueUseCase {
  async execute({ year } = {}) {
    const targetYear = year || new Date().getFullYear();
    const cacheKey = `reports:monthly:${targetYear}`;

    const cached = await cache.get(cacheKey);
    if (cached) return cached;

    const data = await ReportsDataSource.getMonthlyRevenue(targetYear);
    await cache.set(cacheKey, data, 600); // 10 min
    return data;
  }
}

module.exports = new GetMonthlyRevenueUseCase();
