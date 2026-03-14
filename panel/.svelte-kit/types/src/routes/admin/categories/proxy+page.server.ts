// @ts-nocheck
import type { PageServerLoad, Actions } from './$types';
import pool from '$lib/db';
import { fail } from '@sveltejs/kit';

export const load = async () => {
	const [rows] = await pool.query(`
		SELECT * FROM categories ORDER BY display_order ASC, name ASC
	`);

	return {
		categories: rows
	};
};

export const actions = {
	save: async ({ request }: import('./$types').RequestEvent) => {
		const formData = await request.formData();
		const id = formData.get('id') as string;
		const name = formData.get('name') as string;
		const slug = formData.get('slug') as string;
		const description = formData.get('description') as string;
		const icon_key = formData.get('icon_key') as string;
		const display_order = parseInt(formData.get('display_order') as string) || 0;
		const status = formData.get('status') as 'ACTIVE' | 'PASSIVE';

		if (!name || !slug) {
			return fail(400, { error: 'Name and slug are required' });
		}

		try {
			if (id) {
				// Update
				await pool.query(
					`UPDATE categories SET name = ?, slug = ?, description = ?, icon_key = ?, display_order = ?, status = ? WHERE id = ?`,
					[name, slug, description || null, icon_key || null, display_order, status, id]
				);
			} else {
				// Insert
				await pool.query(
					`INSERT INTO categories (id, slug, name, description, icon_key, status, display_order) VALUES (UUID(), ?, ?, ?, ?, ?, ?)`,
					[slug, name, description || null, icon_key || null, status, display_order]
				);
			}
			return { success: true };
		} catch (error) {
			console.error('Error saving category:', error);
			return fail(500, { error: 'Failed to save category' });
		}
	},

	delete: async ({ request }: import('./$types').RequestEvent) => {
		const formData = await request.formData();
		const id = formData.get('id') as string;

		if (!id) {
			return fail(400, { error: 'ID is required' });
		}

		try {
			await pool.query('DELETE FROM categories WHERE id = ?', [id]);
			return { success: true };
		} catch (error) {
			console.error('Error deleting category:', error);
			return fail(500, { error: 'Failed to delete category' });
		}
	}
};
;null as any as PageServerLoad;;null as any as Actions;