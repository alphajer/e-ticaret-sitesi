import { fail, redirect } from "@sveltejs/kit";
import { p as pool } from "../../../../../chunks/db.js";
const load = async () => {
  const [categories] = await pool.query('SELECT id, name FROM categories WHERE status = "ACTIVE" ORDER BY name ASC');
  return { categories };
};
const actions = {
  create: async ({ request }) => {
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
        `INSERT INTO products (id, title, slug, short_description, description, base_price, currency_code, badge_label, status, is_new, is_featured_global)
				 VALUES (UUID(), ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [title, slug, short_description, description, base_price, currency_code, badge_label, status, is_new, is_featured_global]
      );
      const [rows] = await conn.query("SELECT id FROM products WHERE slug = ? ORDER BY created_at DESC LIMIT 1", [slug]);
      const productId = rows[0]?.id;
      if (productId && selectedCategories.length > 0) {
        for (const categoryId of selectedCategories) {
          await conn.query(
            "INSERT INTO product_categories (id, product_id, category_id, is_primary) VALUES (UUID(), ?, ?, ?)",
            [productId, categoryId, 0]
          );
        }
      }
      await conn.commit();
    } catch (e) {
      await conn.rollback();
      console.error("create product failed", e);
      return fail(500, { error: "Failed to create product" });
    } finally {
      conn.release();
    }
    throw redirect(303, "/admin/products");
  }
};
export {
  actions,
  load
};
