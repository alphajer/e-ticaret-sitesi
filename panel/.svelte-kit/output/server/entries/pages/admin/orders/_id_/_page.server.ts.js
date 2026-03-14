import { fail, error } from "@sveltejs/kit";
import { p as pool } from "../../../../../chunks/db.js";
const load = async ({ params }) => {
  const [orders] = await pool.query(
    `
		SELECT o.*, c.full_name, c.email, c.phone
		FROM orders o
		LEFT JOIN customers c ON c.id = o.customer_id
		WHERE o.id = ?
		LIMIT 1
	`,
    [params.id]
  );
  if (!orders[0]) throw error(404, "Order not found");
  const [items] = await pool.query(
    `
		SELECT oi.*, p.title as product_title, v.sku
		FROM order_items oi
		JOIN products p ON p.id = oi.product_id
		LEFT JOIN product_variants v ON v.id = oi.variant_id
		WHERE oi.order_id = ?
	`,
    [params.id]
  );
  return { order: orders[0], items };
};
const actions = {
  updateStatus: async ({ request, params }) => {
    const form = await request.formData();
    const status = String(form.get("status") || "PREPARING");
    const valid = ["PREPARING", "SHIPPED", "DELIVERED", "CANCELLED"];
    if (!valid.includes(status)) return fail(400, { error: "Invalid status" });
    await pool.query("UPDATE orders SET status = ? WHERE id = ?", [status, params.id]);
    return { success: true };
  }
};
export {
  actions,
  load
};
