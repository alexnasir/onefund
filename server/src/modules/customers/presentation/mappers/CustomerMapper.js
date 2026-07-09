const Customer = require('../../domain/entities/Customer');

const CustomerMapper = {
  toDomain(row) {
    if (!row) return null;
    return new Customer({
      id: row.id,
      name: row.name,
      email: row.email,
      phone: row.phone,
      address: row.address,
      avatarUrl: row.avatar_url,
      isActive: row.is_active,
      createdAt: row.created_at,
    });
  },

  toResponseDTO(customer) {
    return {
      id: customer.id,
      name: customer.name,
      email: customer.email,
      phone: customer.phone,
      address: customer.address,
      avatarUrl: customer.avatarUrl,
      isActive: customer.isActive,
      createdAt: customer.createdAt,
    };
  },
};

module.exports = CustomerMapper;
