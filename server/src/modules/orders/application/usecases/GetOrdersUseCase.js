const orderRepository = require('../../data/repositories/OrderRepository');
const OrderMapper = require('../../presentation/mappers/OrderMapper');
const { getPagination, buildMeta } = require('../../../../core/helpers/pagination');
const cache = require('../../../../core/cache/redis');

class GetOrdersUseCase {
  async execute(query) {
    const { page, limit, offset } = getPagination(query);
    const { status, search, sortBy, sortDir } = query;

    const [rows, total] = await Promise.all([
      orderRepository.findAll({ page, limit, offset, status, search, sortBy, sortDir }),
      orderRepository.count({ status, search }),
    ]);

    const data = rows.map((r) => OrderMapper.toResponseDTO(OrderMapper.toDomain(r)));
    const meta = buildMeta(total, page, limit);
    return { data, meta };
  }
}

module.exports = new GetOrdersUseCase();
