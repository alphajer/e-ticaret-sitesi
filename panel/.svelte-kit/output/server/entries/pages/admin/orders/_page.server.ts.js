import { p as pool } from "../../../../chunks/db.js";
import { fail } from "@sveltejs/kit";
const load = async () => {
  const [orders] = await pool.query(`
		SELECT
			o.*,
			c.full_name,
			c.email,
			c.phone,
			(SELECT COUNT(*) FROM order_items WHERE order_id = o.id) as item_count
		FROM orders o
		LEFT JOIN customers c ON o.customer_id = c.id
		ORDER BY o.created_at DESC
		LIMIT 100
	`);
  return {
    orders
  };
};
const actions = {
  updateStatus: async ({ request }) => {
    const formData = await request.formData();
    const id = formData.get("id");
    const status = formData.get("status");
    if (!id || !status) {
      return fail(400, { error: "ID and status are required" });
    }
    const validStatuses = ["PREPARING", "SHIPPED", "DELIVERED", "CANCELLED"];
    if (!validStatuses.includes(status)) {
      return fail(400, { error: "Invalid status" });
    }
    try {
      await pool.query("UPDATE orders SET status = ? WHERE id = ?", [status, id]);
      return { success: true };
    } catch (error) {
      console.error("Error updating order status:", error);
      return fail(500, { error: "Failed to update status" });
    }
  }
};
export {
  actions,
  load
};
