const orderRepository = require('../../data/repositories/OrderRepository');
const { NotFoundError } = require('../../../../core/exceptions/AppError');
const cache = require('../../../../core/cache/redis');

class DeleteOrderUseCase {
  async execute(id) {
    const existing = await orderRepository.findById(id);
    if (!existing) throw new NotFoundError(`Order ${id} not found.`);
    await orderRepository.delete(id);
    await cache.delPattern('orders:*');
    await cache.del('dashboard:stats');
  }
}

module.exports = new DeleteOrderUseCase();
