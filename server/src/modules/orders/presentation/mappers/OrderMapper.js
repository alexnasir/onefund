const Order = require('../../domain/entities/Order');

const OrderMapper = {
  toDomain(row) {
    if (!row) return null;
    return new Order({
      id: row.id,
      orderNumber: row.order_number,
      customerId: row.customer_id,
      customerName: row.customer_name,
      createdBy: row.created_by,
      status: row.status,
      subtotal: parseFloat(row.subtotal),
      tax: parseFloat(row.tax),
      total: parseFloat(row.total),
      notes: row.notes,
      items: row.items || [],
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    });
  },

  toResponseDTO(order) {
    return {
      id: order.id,
      orderNumber: order.orderNumber,
      customer: { id: order.customerId, name: order.customerName },
      status: order.status,
      subtotal: order.subtotal,
      tax: order.tax,
      total: order.total,
      notes: order.notes,
      items: order.items,
      createdAt: order.createdAt,
      updatedAt: order.updatedAt,
    };
  },
};

module.exports = OrderMapper;
