class IOrderRepository {
  async findAll({ page, limit, status, search, sortBy, sortDir }) { throw new Error('Not implemented'); }
  async count({ status, search }) { throw new Error('Not implemented'); }
  async findById(id) { throw new Error('Not implemented'); }
  async create(orderData, items) { throw new Error('Not implemented'); }
  async update(id, data) { throw new Error('Not implemented'); }
  async delete(id) { throw new Error('Not implemented'); }
}

module.exports = IOrderRepository;
