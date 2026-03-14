import { p as pool } from "../../../../chunks/db.js";
import { fail } from "@sveltejs/kit";
const load = async () => {
  try {
    const [collections] = await pool.query("SELECT * FROM collections ORDER BY created_at DESC");
    return { collections };
  } catch (e) {
    console.error("Error loading collections:", e);
    return { collections: [] };
  }
};
const actions = {
  save: async ({ request }) => {
    const formData = await request.formData();
    const id = formData.get("id");
    const title = formData.get("title");
    const slug = formData.get("slug");
    const subtitle = formData.get("subtitle");
    const description = formData.get("description");
    const hero_text = formData.get("hero_text");
    const accent = formData.get("accent");
    const status = formData.get("status") || "DRAFT";
    const start_at = formData.get("start_at") || null;
    const end_at = formData.get("end_at") || null;
    if (!title || !slug) {
      return fail(400, { error: "Title and slug are required" });
    }
    try {
      if (id) {
        await pool.query(
          `UPDATE collections SET title = ?, slug = ?, subtitle = ?, description = ?, hero_text = ?, accent = ?, status = ?, start_at = ?, end_at = ? WHERE id = ?`,
          [title, slug, subtitle || null, description || null, hero_text || null, accent || null, status, start_at, end_at, id]
        );
      } else {
        await pool.query(
          `INSERT INTO collections (id, title, slug, subtitle, description, hero_text, accent, status, start_at, end_at) VALUES (UUID(), ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [title, slug, subtitle || null, description || null, hero_text || null, accent || null, status, start_at, end_at]
        );
      }
      return { success: true };
    } catch (error) {
      console.error("Error saving collection:", error);
      return fail(500, { error: "Failed to save collection" });
    }
  },
  delete: async ({ request }) => {
    const formData = await request.formData();
    const id = formData.get("id");
    if (!id) {
      return fail(400, { error: "ID is required" });
    }
    try {
      await pool.query("DELETE FROM collections WHERE id = ?", [id]);
      return { success: true };
    } catch (error) {
      console.error("Error deleting collection:", error);
      return fail(500, { error: "Failed to delete collection" });
    }
  }
};
export {
  actions,
  load
};
