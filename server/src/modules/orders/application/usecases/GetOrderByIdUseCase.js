const orderRepository = require('../../data/repositories/OrderRepository');
const OrderMapper = require('../../presentation/mappers/OrderMapper');
const { NotFoundError } = require('../../../../core/exceptions/AppError');

class GetOrderByIdUseCase {
  async execute(id) {
    const row = await orderRepository.findById(id);
    if (!row) throw new NotFoundError(`Order ${id} not found.`);
    return OrderMapper.toResponseDTO(OrderMapper.toDomain(row));
  }
}

module.exports = new GetOrderByIdUseCase();
