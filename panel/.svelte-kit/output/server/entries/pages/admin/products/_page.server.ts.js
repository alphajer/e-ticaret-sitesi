import { p as pool } from "../../../../chunks/db.js";
import { fail } from "@sveltejs/kit";
const load = async () => {
  const [products] = await pool.query(`
		SELECT
			p.*,
			(SELECT url FROM product_media WHERE product_id = p.id AND is_primary = 1 LIMIT 1) as primary_image,
			(SELECT GROUP_CONCAT(c.name SEPARATOR ', ') FROM product_categories pc JOIN categories c ON c.id = pc.category_id WHERE pc.product_id = p.id AND pc.is_primary = 1) as primary_categories,
			(SELECT COUNT(*) FROM product_variants WHERE product_id = p.id) as variant_count,
			(SELECT SUM(stock) FROM product_variants WHERE product_id = p.id) as total_stock
		FROM products p
		ORDER BY p.created_at DESC
	`);
  const [categories] = await pool.query('SELECT * FROM categories WHERE status = "ACTIVE" ORDER BY display_order ASC, name ASC');
  return {
    products,
    categories
  };
};
const actions = {
  save: async ({ request }) => {
    const formData = await request.formData();
    const id = formData.get("id");
    const title = formData.get("title");
    const slug = formData.get("slug");
    const short_description = formData.get("short_description");
    const description = formData.get("description");
    const base_price = parseFloat(formData.get("base_price")) || 0;
    const currency_code = formData.get("currency_code") || "TRY";
    const badge_label = formData.get("badge_label");
    const is_new = formData.get("is_new") === "on" ? 1 : 0;
    const is_featured_global = formData.get("is_featured_global") === "on" ? 1 : 0;
    const status = formData.get("status") || "DRAFT";
    if (!title || !slug) {
      return fail(400, { error: "Title and slug are required" });
    }
    try {
      if (id) {
        await pool.query(
          `UPDATE products SET title = ?, slug = ?, short_description = ?, description = ?, base_price = ?, currency_code = ?, badge_label = ?, is_new = ?, is_featured_global = ?, status = ? WHERE id = ?`,
          [title, slug, short_description || null, description || null, base_price, currency_code, badge_label || null, is_new, is_featured_global, status, id]
        );
      } else {
        await pool.query(
          `INSERT INTO products (id, title, slug, short_description, description, base_price, currency_code, badge_label, is_new, is_featured_global, status) VALUES (UUID(), ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [title, slug, short_description || null, description || null, base_price, currency_code, badge_label || null, is_new, is_featured_global, status]
        );
      }
      return { success: true };
    } catch (error) {
      console.error("Error saving product:", error);
      return fail(500, { error: "Failed to save product" });
    }
  },
  delete: async ({ request }) => {
    const formData = await request.formData();
    const id = formData.get("id");
    if (!id) {
      return fail(400, { error: "ID is required" });
    }
    try {
      await pool.query("DELETE FROM products WHERE id = ?", [id]);
      return { success: true };
    } catch (error) {
      console.error("Error deleting product:", error);
      return fail(500, { error: "Failed to delete product" });
    }
  },
  saveVariant: async ({ request }) => {
    const formData = await request.formData();
    const id = formData.get("id");
    const product_id = formData.get("product_id");
    const sku = formData.get("sku");
    const size = formData.get("size");
    const color = formData.get("color");
    const stock = parseInt(formData.get("stock")) || 0;
    const price_override = parseFloat(formData.get("price_override")) || null;
    const status = formData.get("status") || "ACTIVE";
    const is_default = formData.get("is_default") === "on" ? 1 : 0;
    if (!sku || !product_id) {
      return fail(400, { error: "SKU and product are required" });
    }
    try {
      if (id) {
        await pool.query(
          `UPDATE product_variants SET sku = ?, size = ?, color = ?, stock = ?, price_override = ?, status = ?, is_default = ? WHERE id = ?`,
          [sku, size || null, color || null, stock, price_override, status, is_default, id]
        );
      } else {
        await pool.query(
          `INSERT INTO product_variants (id, product_id, sku, size, color, stock, price_override, status, is_default) VALUES (UUID(), ?, ?, ?, ?, ?, ?, ?, ?)`,
          [product_id, sku, size || null, color || null, stock, price_override, status, is_default]
        );
      }
      return { success: true };
    } catch (error) {
      console.error("Error saving variant:", error);
      return fail(500, { error: "Failed to save variant" });
    }
  },
  deleteVariant: async ({ request }) => {
    const formData = await request.formData();
    const id = formData.get("id");
    if (!id) {
      return fail(400, { error: "ID is required" });
    }
    try {
      await pool.query("DELETE FROM product_variants WHERE id = ?", [id]);
      return { success: true };
    } catch (error) {
      console.error("Error deleting variant:", error);
      return fail(500, { error: "Failed to delete variant" });
    }
  },
  saveMedia: async ({ request }) => {
    const formData = await request.formData();
    const id = formData.get("id");
    const product_id = formData.get("product_id");
    const media_type = formData.get("media_type");
    const url = formData.get("url");
    const alt_text = formData.get("alt_text");
    const is_primary = formData.get("is_primary") === "on" ? 1 : 0;
    const display_order = parseInt(formData.get("display_order")) || 0;
    if (!url || !product_id) {
      return fail(400, { error: "URL and product are required" });
    }
    try {
      if (id) {
        await pool.query(
          `UPDATE product_media SET media_type = ?, url = ?, alt_text = ?, is_primary = ?, display_order = ? WHERE id = ?`,
          [media_type, url, alt_text || null, is_primary, display_order, id]
        );
      } else {
        await pool.query(
          `INSERT INTO product_media (id, product_id, media_type, url, alt_text, is_primary, display_order) VALUES (UUID(), ?, ?, ?, ?, ?, ?)`,
          [product_id, media_type, url, alt_text || null, is_primary, display_order]
        );
      }
      return { success: true };
    } catch (error) {
      console.error("Error saving media:", error);
      return fail(500, { error: "Failed to save media" });
    }
  },
  deleteMedia: async ({ request }) => {
    const formData = await request.formData();
    const id = formData.get("id");
    if (!id) {
      return fail(400, { error: "ID is required" });
    }
    try {
      await pool.query("DELETE FROM product_media WHERE id = ?", [id]);
      return { success: true };
    } catch (error) {
      console.error("Error deleting media:", error);
      return fail(500, { error: "Failed to delete media" });
    }
  }
};
export {
  actions,
  load
};
