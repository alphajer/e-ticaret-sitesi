import { fail, error } from "@sveltejs/kit";
import { p as pool } from "../../../../../chunks/db.js";
const load = async ({ params }) => {
  const [products] = await pool.query("SELECT * FROM products WHERE id = ? LIMIT 1", [params.id]);
  if (!products[0]) throw error(404, "Product not found");
  const [categories] = await pool.query('SELECT id, name FROM categories WHERE status = "ACTIVE" ORDER BY name ASC');
  const [selectedCategories] = await pool.query(
    "SELECT category_id FROM product_categories WHERE product_id = ?",
    [params.id]
  );
  const selectedIds = selectedCategories.map((x) => x.category_id);
  return { product: products[0], categories, selectedIds };
};
const actions = {
  save: async ({ request, params }) => {
    const form = await request.formData();
    const title = String(form.get("title") || "");
    const slug = String(form.get("slug") || "");
    const short_description = String(form.get("short_description") || "") || null;
    const description = String(form.get("description") || "") || null;
    const base_price = Number(form.get("base_price") || 0);
    const currency_code = String(form.get("currency_code") || "TRY");
    const badge_label = String(form.get("badge_label") || "") || null;
    const status = String(form.get("status") || "DRAFT");
    const is_new = form.get("is_new") === "on" ? 1 : 0;
    const is_featured_global = form.get("is_featured_global") === "on" ? 1 : 0;
    const selectedCategories = form.getAll("category_ids").map(String);
    if (!title || !slug) return fail(400, { error: "Title and slug required" });
    const conn = await pool.getConnection();
    try {
      await conn.beginTransaction();
      await conn.query(
        `UPDATE products SET title=?, slug=?, short_description=?, description=?, base_price=?, currency_code=?, badge_label=?, status=?, is_new=?, is_featured_global=? WHERE id=?`,
        [
          title,
          slug,
          short_description,
          description,
          base_price,
          currency_code,
          badge_label,
          status,
          is_new,
          is_featured_global,
          params.id
        ]
      );
      await conn.query("DELETE FROM product_categories WHERE product_id = ?", [params.id]);
      for (const categoryId of selectedCategories) {
        await conn.query(
          "INSERT INTO product_categories (id, product_id, category_id, is_primary) VALUES (UUID(), ?, ?, ?)",
          [params.id, categoryId, 0]
        );
      }
      await conn.commit();
      return { success: true };
    } catch (e) {
      await conn.rollback();
      console.error("save product failed", e);
      return fail(500, { error: "Failed to save product" });
    } finally {
      conn.release();
    }
  }
};
export {
  actions,
  load
};
