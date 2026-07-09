const orderRepository = require('../../data/repositories/OrderRepository');
const OrderMapper = require('../../presentation/mappers/OrderMapper');
const { generateOrderNumber } = require('../../../../core/helpers/orderNumber');
const cache = require('../../../../core/cache/redis');

class CreateOrderUseCase {
  async execute({ customerId, notes, items, createdBy }) {
    const subtotal = items.reduce((sum, i) => sum + i.unit_price * i.quantity, 0);
    const tax = parseFloat((subtotal * 0.16).toFixed(2)); // 16% VAT
    const total = parseFloat((subtotal + tax).toFixed(2));

    const orderData = {
      order_number: generateOrderNumber(),
      customer_id: customerId,
      created_by: createdBy,
      status: 'pending',
      subtotal,
      tax,
      total,
      notes,
    };

    const itemRows = items.map((i) => ({
      product_id: i.productId || null,
      product_name: i.productName,
      unit_price: i.unit_price,
      quantity: i.quantity,
      total: parseFloat((i.unit_price * i.quantity).toFixed(2)),
    }));

    const row = await orderRepository.create(orderData, itemRows);
    await cache.delPattern('orders:*');
    await cache.del('dashboard:stats');

    const full = await orderRepository.findById(row.id);
    return OrderMapper.toResponseDTO(OrderMapper.toDomain(full));
  }
}

module.exports = new CreateOrderUseCase();
