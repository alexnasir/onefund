const db = require('../../../../core/database/knex');

class CustomerRepository {
  async findAll({ limit, offset, search, sortBy = 'created_at', sortDir = 'desc' }) {
    let query = db('customers');
    if (search) {
      query = query.where((q) =>
        q.whereILike('name', `%${search}%`).orWhereILike('email', `%${search}%`)
      );
    }
    const allowed = ['created_at', 'name', 'email'];
    const col = allowed.includes(sortBy) ? sortBy : 'created_at';
    return query.orderBy(col, sortDir === 'asc' ? 'asc' : 'desc').limit(limit).offset(offset);
  }

  async count({ search }) {
    let query = db('customers');
    if (search) query = query.whereILike('name', `%${search}%`).orWhereILike('email', `%${search}%`);
    const [{ count }] = await query.count('id as count');
    return parseInt(count, 10);
  }

  async findById(id) {
    return db('customers').where('id', id).first();
  }

  async getOrderHistory(customerId, { limit, offset }) {
    return db('orders')
      .where('customer_id', customerId)
      .orderBy('created_at', 'desc')
      .limit(limit)
      .offset(offset);
  }

  async getStats(customerId) {
    const [stats] = await db('orders')
      .where('customer_id', customerId)
      .select(
        db.raw('COUNT(*) as total_orders'),
        db.raw('SUM(total) as total_spent'),
        db.raw("COUNT(*) FILTER (WHERE status = 'delivered') as delivered_orders"),
        db.raw("COUNT(*) FILTER (WHERE status = 'cancelled') as cancelled_orders"),
        db.raw('MAX(created_at) as last_order_date')
      );
    return stats;
  }

  async create(data) {
    const [customer] = await db('customers').insert(data).returning('*');
    return customer;
  }

  async update(id, data) {
    const [customer] = await db('customers')
      .where('id', id)
      .update({ ...data, updated_at: db.fn.now() })
      .returning('*');
    return customer;
  }

  async delete(id) {
    return db('customers').where('id', id).delete();
  }
}

module.exports = new CustomerRepository();
