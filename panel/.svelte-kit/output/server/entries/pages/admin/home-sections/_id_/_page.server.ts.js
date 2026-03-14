import { fail, error } from "@sveltejs/kit";
import { p as pool } from "../../../../../chunks/db.js";
const load = async ({ params }) => {
  const [sections] = await pool.query("SELECT * FROM home_sections WHERE id = ? LIMIT 1", [params.id]);
  if (!sections[0]) throw error(404, "Section not found");
  const [items] = await pool.query(
    "SELECT * FROM home_section_items WHERE section_id = ? ORDER BY display_order ASC, created_at DESC",
    [params.id]
  );
  const [products] = await pool.query("SELECT id, title FROM products ORDER BY title ASC");
  const [collections] = await pool.query("SELECT id, title FROM collections ORDER BY title ASC");
  const [categories] = await pool.query("SELECT id, name FROM categories ORDER BY name ASC");
  return { section: sections[0], items, products, collections, categories };
};
const actions = {
  saveSection: async ({ request, params }) => {
    const form = await request.formData();
    const title = String(form.get("title") || "") || null;
    const subtitle = String(form.get("subtitle") || "") || null;
    const display_order = Number(form.get("display_order") || 0);
    const status = String(form.get("status") || "ACTIVE");
    const config_json = String(form.get("config_json") || "{}");
    const starts_at = String(form.get("starts_at") || "") || null;
    const ends_at = String(form.get("ends_at") || "") || null;
    await pool.query(
      `UPDATE home_sections SET title=?, subtitle=?, display_order=?, status=?, config_json=?, starts_at=?, ends_at=? WHERE id=?`,
      [title, subtitle, display_order, status, config_json, starts_at, ends_at, params.id]
    );
    return { success: true };
  },
  saveItem: async ({ request, params }) => {
    const form = await request.formData();
    const id = String(form.get("id") || "");
    const item_type = String(form.get("item_type") || "LINK");
    const ref_product_id = String(form.get("ref_product_id") || "") || null;
    const ref_collection_id = String(form.get("ref_collection_id") || "") || null;
    const ref_category_id = String(form.get("ref_category_id") || "") || null;
    const title = String(form.get("title") || "") || null;
    const subtitle = String(form.get("subtitle") || "") || null;
    const description = String(form.get("description") || "") || null;
    const image_url = String(form.get("image_url") || "") || null;
    const cta_label = String(form.get("cta_label") || "") || null;
    const cta_url = String(form.get("cta_url") || "") || null;
    const badge_label = String(form.get("badge_label") || "") || null;
    const display_order = Number(form.get("display_order") || 0);
    const status = String(form.get("status") || "ACTIVE");
    const config_json = String(form.get("config_json") || "{}");
    try {
      if (id) {
        await pool.query(
          `UPDATE home_section_items SET item_type=?, ref_product_id=?, ref_collection_id=?, ref_category_id=?, title=?, subtitle=?, description=?, image_url=?, cta_label=?, cta_url=?, badge_label=?, display_order=?, status=?, config_json=? WHERE id=?`,
          [
            item_type,
            ref_product_id,
            ref_collection_id,
            ref_category_id,
            title,
            subtitle,
            description,
            image_url,
            cta_label,
            cta_url,
            badge_label,
            display_order,
            status,
            config_json,
            id
          ]
        );
      } else {
        await pool.query(
          `INSERT INTO home_section_items (id, section_id, item_type, ref_product_id, ref_collection_id, ref_category_id, title, subtitle, description, image_url, cta_label, cta_url, badge_label, display_order, status, config_json) VALUES (UUID(), ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            params.id,
            item_type,
            ref_product_id,
            ref_collection_id,
            ref_category_id,
            title,
            subtitle,
            description,
            image_url,
            cta_label,
            cta_url,
            badge_label,
            display_order,
            status,
            config_json
          ]
        );
      }
      return { success: true };
    } catch (e) {
      console.error("save item error", e);
      return fail(500, { error: "Failed to save item" });
    }
  },
  deleteItem: async ({ request }) => {
    const form = await request.formData();
    const id = String(form.get("id") || "");
    if (!id) return fail(400, { error: "id required" });
    await pool.query("DELETE FROM home_section_items WHERE id = ?", [id]);
    return { success: true };
  }
};
export {
  actions,
  load
};
