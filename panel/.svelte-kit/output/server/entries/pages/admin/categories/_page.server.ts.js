import { p as pool } from "../../../../chunks/db.js";
import { fail } from "@sveltejs/kit";
const load = async () => {
  const [rows] = await pool.query(`
		SELECT * FROM categories ORDER BY display_order ASC, name ASC
	`);
  return {
    categories: rows
  };
};
const actions = {
  save: async ({ request }) => {
    const formData = await request.formData();
    const id = formData.get("id");
    const name = formData.get("name");
    const slug = formData.get("slug");
    const description = formData.get("description");
    const icon_key = formData.get("icon_key");
    const display_order = parseInt(formData.get("display_order")) || 0;
    const status = formData.get("status");
    if (!name || !slug) {
      return fail(400, { error: "Name and slug are required" });
    }
    try {
      if (id) {
        await pool.query(
          `UPDATE categories SET name = ?, slug = ?, description = ?, icon_key = ?, display_order = ?, status = ? WHERE id = ?`,
          [name, slug, description || null, icon_key || null, display_order, status, id]
        );
      } else {
        await pool.query(
          `INSERT INTO categories (id, slug, name, description, icon_key, status, display_order) VALUES (UUID(), ?, ?, ?, ?, ?, ?)`,
          [slug, name, description || null, icon_key || null, status, display_order]
        );
      }
      return { success: true };
    } catch (error) {
      console.error("Error saving category:", error);
      return fail(500, { error: "Failed to save category" });
    }
  },
  delete: async ({ request }) => {
    const formData = await request.formData();
    const id = formData.get("id");
    if (!id) {
      return fail(400, { error: "ID is required" });
    }
    try {
      await pool.query("DELETE FROM categories WHERE id = ?", [id]);
      return { success: true };
    } catch (error) {
      console.error("Error deleting category:", error);
      return fail(500, { error: "Failed to delete category" });
    }
  }
};
export {
  actions,
  load
};
