const db = require('../../../../core/database/knex');
const IOrderRepository = require('../../domain/repositories/IOrderRepository');

class OrderRepository extends IOrderRepository {
  _baseQuery() {
    return db('orders')
      .leftJoin('customers', 'orders.customer_id', 'customers.id')
      .select(
        'orders.*',
        'customers.name as customer_name',
        'customers.email as customer_email'
      );
  }

  async findAll({ page, limit, offset, status, search, sortBy = 'created_at', sortDir = 'desc' }) {
    let query = this._baseQuery();
    if (status) query = query.where('orders.status', status);
    if (search) {
      query = query.where((q) =>
        q.whereILike('orders.order_number', `%${search}%`)
         .orWhereILike('customers.name', `%${search}%`)
      );
    }
    const allowedSort = ['created_at', 'total', 'status', 'order_number'];
    const col = allowedSort.includes(sortBy) ? `orders.${sortBy}` : 'orders.created_at';
    return query.orderBy(col, sortDir === 'asc' ? 'asc' : 'desc').limit(limit).offset(offset);
  }

  async count({ status, search }) {
    let query = db('orders').leftJoin('customers', 'orders.customer_id', 'customers.id');
    if (status) query = query.where('orders.status', status);
    if (search) {
      query = query.where((q) =>
        q.whereILike('orders.order_number', `%${search}%`)
         .orWhereILike('customers.name', `%${search}%`)
      );
    }
    const [{ count }] = await query.count('orders.id as count');
    return parseInt(count, 10);
  }

  async findById(id) {
    const order = await this._baseQuery().where('orders.id', id).first();
    if (!order) return null;
    const items = await db('order_items').where('order_id', id);
    return { ...order, items };
  }

  async create(orderData, items) {
    return db.transaction(async (trx) => {
      const [order] = await trx('orders').insert(orderData).returning('*');
      if (items && items.length) {
        const rows = items.map((i) => ({ ...i, order_id: order.id }));
        await trx('order_items').insert(rows);
      }
      return order;
    });
  }

  async update(id, data) {
    const [order] = await db('orders')
      .where('id', id)
      .update({ ...data, updated_at: db.fn.now() })
      .returning('*');
    return order;
  }

  async delete(id) {
    return db('orders').where('id', id).delete();
  }
}

module.exports = new OrderRepository();
