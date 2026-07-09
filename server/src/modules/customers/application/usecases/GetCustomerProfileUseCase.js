const customerRepository = require('../../data/repositories/CustomerRepository');
const CustomerMapper = require('../../presentation/mappers/CustomerMapper');
const { NotFoundError } = require('../../../../core/exceptions/AppError');
const { getPagination, buildMeta } = require('../../../../core/helpers/pagination');

class GetCustomerProfileUseCase {
  async execute(id, query = {}) {
    const row = await customerRepository.findById(id);
    if (!row) throw new NotFoundError(`Customer ${id} not found.`);

    const { page, limit, offset } = getPagination(query);
    const [orders, stats] = await Promise.all([
      customerRepository.getOrderHistory(id, { limit, offset }),
      customerRepository.getStats(id),
    ]);

    return {
      profile: CustomerMapper.toResponseDTO(CustomerMapper.toDomain(row)),
      stats: {
        totalOrders: parseInt(stats.total_orders, 10) || 0,
        totalSpent: parseFloat(stats.total_spent) || 0,
        deliveredOrders: parseInt(stats.delivered_orders, 10) || 0,
        cancelledOrders: parseInt(stats.cancelled_orders, 10) || 0,
        lastOrderDate: stats.last_order_date,
      },
      orders,
      meta: buildMeta(parseInt(stats.total_orders, 10) || 0, page, limit),
    };
  }
}

module.exports = new GetCustomerProfileUseCase();
