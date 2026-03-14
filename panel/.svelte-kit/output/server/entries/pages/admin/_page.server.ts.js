import { p as pool } from "../../../chunks/db.js";
const load = async () => {
  try {
    const [orders] = await pool.query("SELECT COUNT(*) as count, SUM(grand_total) as total FROM orders");
    const [products] = await pool.query(
      'SELECT COUNT(CASE WHEN status = "ACTIVE" THEN 1 END) as active, COUNT(CASE WHEN status = "PASSIVE" THEN 1 END) as passive FROM products'
    );
    const [customers] = await pool.query("SELECT COUNT(*) as count FROM customers");
    const [reviews] = await pool.query('SELECT COUNT(*) as count FROM reviews WHERE status = "PENDING"');
    const [recentOrders] = await pool.query(`
			SELECT o.id, o.order_number, o.grand_total, o.status, o.created_at, c.full_name, c.email
			FROM orders o
			LEFT JOIN customers c ON o.customer_id = c.id
			ORDER BY o.created_at DESC
			LIMIT 10
		`);
    const [bestSellers] = await pool.query(`
			SELECT p.id, p.title, p.slug, bs.sold_qty, bs.revenue
			FROM best_sellers_30d bs
			JOIN products p ON p.id = bs.product_id
			ORDER BY bs.rank_no ASC
			LIMIT 5
		`);
    const [summaryRows] = await pool.query(`
			SELECT
				COUNT(*) as total_orders,
				COALESCE(SUM(grand_total), 0) as total_revenue,
				COALESCE(AVG(grand_total), 0) as avg_order,
				COALESCE(SUM(CASE WHEN status = 'CANCELLED' THEN 1 ELSE 0 END) / NULLIF(COUNT(*), 0), 0) as cancel_rate
			FROM orders
		`);
    const [periodRows] = await pool.query(`
			SELECT DATE(created_at) as period_date, COUNT(*) as order_count, COALESCE(SUM(grand_total), 0) as revenue
			FROM orders
			GROUP BY DATE(created_at)
			ORDER BY period_date DESC
			LIMIT 30
		`);
    return {
      stats: {
        totalOrders: orders[0]?.count || 0,
        totalRevenue: orders[0]?.total || 0,
        activeProducts: products[0]?.active || 0,
        passiveProducts: products[0]?.passive || 0,
        totalCustomers: customers[0]?.count || 0,
        pendingReviews: reviews[0]?.count || 0
      },
      recentOrders,
      bestSellers,
      summary: summaryRows[0] || { total_orders: 0, total_revenue: 0, avg_order: 0, cancel_rate: 0 },
      periodRows
    };
  } catch (error) {
    console.error("Dashboard load error:", error);
    return {
      stats: {
        totalOrders: 0,
        totalRevenue: 0,
        activeProducts: 0,
        passiveProducts: 0,
        totalCustomers: 0,
        pendingReviews: 0
      },
      recentOrders: [],
      bestSellers: [],
      summary: { total_orders: 0, total_revenue: 0, avg_order: 0, cancel_rate: 0 },
      periodRows: []
    };
  }
};
export {
  load
};
