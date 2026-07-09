const db = require('../../../../core/database/knex');

/**
 * ReportsDataSource — all raw SQL aggregation queries live here.
 * Use cases call this; controllers never touch it.
 */
const ReportsDataSource = {
  async getDashboardStats() {
    const [orders] = await db('orders').select(
      db.raw('COUNT(*) as total_orders'),
      db.raw('SUM(total) as total_revenue'),
      db.raw("COUNT(*) FILTER (WHERE status = 'pending')    as pending_orders"),
      db.raw("COUNT(*) FILTER (WHERE status = 'processing') as processing_orders"),
      db.raw("COUNT(*) FILTER (WHERE status = 'delivered')  as delivered_orders"),
      db.raw("COUNT(*) FILTER (WHERE status = 'cancelled')  as cancelled_orders")
    );

    const [customers] = await db('customers').select(
      db.raw('COUNT(*) as total_customers'),
      db.raw("COUNT(*) FILTER (WHERE is_active = true) as active_customers")
    );

    // Revenue this month vs last month for growth %
    const now = new Date();
    const thisMonthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const lastMonthStart = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const lastMonthEnd   = new Date(now.getFullYear(), now.getMonth(), 0);

    const [thisMonth] = await db('orders')
      .where('created_at', '>=', thisMonthStart)
      .where('status', '!=', 'cancelled')
      .select(db.raw('COALESCE(SUM(total), 0) as revenue'));

    const [lastMonth] = await db('orders')
      .where('created_at', '>=', lastMonthStart)
      .where('created_at', '<=', lastMonthEnd)
      .where('status', '!=', 'cancelled')
      .select(db.raw('COALESCE(SUM(total), 0) as revenue'));

    const thisRev  = parseFloat(thisMonth.revenue) || 0;
    const lastRev  = parseFloat(lastMonth.revenue) || 0;
    const growth   = lastRev === 0 ? 100 : parseFloat((((thisRev - lastRev) / lastRev) * 100).toFixed(2));

    return { orders, customers, revenueThisMonth: thisRev, revenueLastMonth: lastRev, revenueGrowth: growth };
  },

  async getMonthlyRevenue(year) {
    const targetYear = year || new Date().getFullYear();
    const rows = await db('orders')
      .whereRaw('EXTRACT(YEAR FROM created_at) = ?', [targetYear])
      .where('status', '!=', 'cancelled')
      .select(
        db.raw('EXTRACT(MONTH FROM created_at) as month'),
        db.raw('COUNT(*) as order_count'),
        db.raw('SUM(total) as revenue')
      )
      .groupByRaw('EXTRACT(MONTH FROM created_at)')
      .orderByRaw('EXTRACT(MONTH FROM created_at)');

    // Fill all 12 months (zeros for months without data)
    const map = {};
    rows.forEach((r) => { map[parseInt(r.month, 10)] = r; });
    const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    return months.map((name, i) => ({
      month: name,
      monthNumber: i + 1,
      orderCount: parseInt(map[i + 1]?.order_count || 0, 10),
      revenue: parseFloat(map[i + 1]?.revenue || 0),
    }));
  },

  async getOrdersByStatus() {
    return db('orders')
      .select('status', db.raw('COUNT(*) as count'), db.raw('SUM(total) as total_value'))
      .groupBy('status')
      .orderBy('count', 'desc');
  },

  async getCustomerGrowth(months = 6) {
    return db('customers')
      .whereRaw('created_at >= NOW() - INTERVAL ?? MONTH', [months])
      .select(
        db.raw("TO_CHAR(created_at, 'YYYY-MM') as period"),
        db.raw('COUNT(*) as new_customers')
      )
      .groupByRaw("TO_CHAR(created_at, 'YYYY-MM')")
      .orderBy('period', 'asc');
  },

  async getTopCustomers(limit = 10) {
    return db('orders')
      .join('customers', 'orders.customer_id', 'customers.id')
      .where('orders.status', '!=', 'cancelled')
      .select(
        'customers.id',
        'customers.name',
        'customers.email',
        db.raw('COUNT(orders.id) as order_count'),
        db.raw('SUM(orders.total) as total_spent')
      )
      .groupBy('customers.id', 'customers.name', 'customers.email')
      .orderBy('total_spent', 'desc')
      .limit(limit);
  },

  async getSalesReport({ startDate, endDate }) {
    let query = db('orders')
      .leftJoin('customers', 'orders.customer_id', 'customers.id')
      .select(
        'orders.id',
        'orders.order_number',
        'customers.name as customer_name',
        'orders.status',
        'orders.total',
        'orders.created_at'
      )
      .orderBy('orders.created_at', 'desc');

    if (startDate) query = query.where('orders.created_at', '>=', new Date(startDate));
    if (endDate)   query = query.where('orders.created_at', '<=', new Date(endDate));

    return query;
  },
};

module.exports = ReportsDataSource;
