// @ts-nocheck
import type { Actions, PageServerLoad } from './$types';
import { fail } from '@sveltejs/kit';
import pool from '$lib/db';

export const load = async () => {
	const [discounts] = await pool.query(`
		SELECT d.*, p.title as product_title, c.title as collection_title
		FROM discounts d
		LEFT JOIN products p ON p.id = d.product_id
		LEFT JOIN collections c ON c.id = d.collection_id
		ORDER BY d.priority DESC, d.created_at DESC
	`);
	const [products] = await pool.query('SELECT id, title FROM products ORDER BY title ASC');
	const [collections] = await pool.query('SELECT id, title FROM collections ORDER BY title ASC');
	return { discounts, products, collections };
};

export const actions = {
	save: async ({ request }: import('./$types').RequestEvent) => {
		const form = await request.formData();
		const id = String(form.get('id') || '');
		const code = String(form.get('code') || '') || null;
		const title = String(form.get('title') || '');
		const scope_type = String(form.get('scope_type') || 'GLOBAL');
		const product_id = String(form.get('product_id') || '') || null;
		const collection_id = String(form.get('collection_id') || '') || null;
		const discount_type = String(form.get('discount_type') || 'PERCENT');
		const value = Number(form.get('value') || 0);
		const priority = Number(form.get('priority') || 0);
		const is_active = form.get('is_active') === 'on' ? 1 : 0;
		const starts_at = String(form.get('starts_at') || '') || null;
		const ends_at = String(form.get('ends_at') || '') || null;

		if (!title || Number.isNaN(value)) {
			return fail(400, { error: 'Invalid discount form data' });
		}
		if (scope_type === 'PRODUCT' && !product_id) {
			return fail(400, { error: 'Product discount requires product selection' });
		}
		if (scope_type === 'COLLECTION' && !collection_id) {
			return fail(400, { error: 'Collection discount requires collection selection' });
		}

		try {
			if (id) {
				await pool.query(
					`UPDATE discounts SET code=?, title=?, scope_type=?, product_id=?, collection_id=?, discount_type=?, value=?, priority=?, is_active=?, starts_at=?, ends_at=? WHERE id=?`,
					[code, title, scope_type, product_id, collection_id, discount_type, value, priority, is_active, starts_at, ends_at, id]
				);
			} else {
				await pool.query(
					`INSERT INTO discounts (id, code, title, scope_type, product_id, collection_id, discount_type, value, priority, is_active, starts_at, ends_at) VALUES (UUID(), ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
					[code, title, scope_type, product_id, collection_id, discount_type, value, priority, is_active, starts_at, ends_at]
				);
			}
			return { success: true };
		} catch (error) {
			console.error('discount save error:', error);
			return fail(500, { error: 'Failed to save discount' });
		}
	},
	delete: async ({ request }: import('./$types').RequestEvent) => {
		const form = await request.formData();
		const id = String(form.get('id') || '');
		if (!id) return fail(400, { error: 'id required' });
		try {
			await pool.query('DELETE FROM discounts WHERE id = ?', [id]);
			return { success: true };
		} catch (error) {
			console.error('discount delete error:', error);
			return fail(500, { error: 'Failed to delete discount' });
		}
	}
};
;null as any as PageServerLoad;;null as any as Actions;