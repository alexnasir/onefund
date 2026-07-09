const orderRepository = require('../../data/repositories/OrderRepository');
const OrderMapper = require('../../presentation/mappers/OrderMapper');
const { NotFoundError } = require('../../../../core/exceptions/AppError');
const cache = require('../../../../core/cache/redis');

class UpdateOrderUseCase {
  async execute(id, data) {
    const existing = await orderRepository.findById(id);
    if (!existing) throw new NotFoundError(`Order ${id} not found.`);

    const allowed = ['status', 'notes'];
    const update = {};
    allowed.forEach((k) => { if (data[k] !== undefined) update[k] = data[k]; });

    const row = await orderRepository.update(id, update);
    await cache.delPattern('orders:*');
    await cache.del('dashboard:stats');
    return OrderMapper.toResponseDTO(OrderMapper.toDomain({ ...existing, ...row }));
  }
}

module.exports = new UpdateOrderUseCase();
