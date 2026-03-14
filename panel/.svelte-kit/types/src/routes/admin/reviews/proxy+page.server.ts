// @ts-nocheck
import type { Actions, PageServerLoad } from './$types';
import { fail } from '@sveltejs/kit';
import pool from '$lib/db';

export const load = async () => {
	const [reviews] = await pool.query(`
		SELECT r.*, p.title as product_title
		FROM reviews r
		JOIN products p ON p.id = r.product_id
		ORDER BY r.created_at DESC
	`);
	const [products] = await pool.query('SELECT id, title FROM products ORDER BY title ASC');
	return { reviews, products };
};

export const actions = {
	save: async ({ request }: import('./$types').RequestEvent) => {
		const form = await request.formData();
		const id = String(form.get('id') || '');
		const product_id = String(form.get('product_id') || '');
		const author_name = String(form.get('author_name') || '');
		const city = String(form.get('city') || '') || null;
		const rating = Number(form.get('rating') || 5);
		const review_text = String(form.get('review_text') || '');
		const verified_purchase = form.get('verified_purchase') === 'on' ? 1 : 0;
		const size_info = String(form.get('size_info') || '') || null;
		const fit_info = String(form.get('fit_info') || '') || null;
		const status = String(form.get('status') || 'PUBLISHED');

		if (!product_id || !author_name || !review_text) {
			return fail(400, { error: 'Missing required fields' });
		}

		try {
			if (id) {
				await pool.query(
					`UPDATE reviews SET product_id=?, author_name=?, city=?, rating=?, review_text=?, verified_purchase=?, size_info=?, fit_info=?, status=? WHERE id=?`,
					[product_id, author_name, city, rating, review_text, verified_purchase, size_info, fit_info, status, id]
				);
			} else {
				await pool.query(
					`INSERT INTO reviews (id, product_id, author_name, city, rating, review_text, verified_purchase, size_info, fit_info, status) VALUES (UUID(), ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
					[product_id, author_name, city, rating, review_text, verified_purchase, size_info, fit_info, status]
				);
			}
			return { success: true };
		} catch (error) {
			console.error('review save error:', error);
			return fail(500, { error: 'Failed to save review' });
		}
	},
	delete: async ({ request }: import('./$types').RequestEvent) => {
		const form = await request.formData();
		const id = String(form.get('id') || '');
		if (!id) return fail(400, { error: 'id required' });
		try {
			await pool.query('DELETE FROM reviews WHERE id = ?', [id]);
			return { success: true };
		} catch (error) {
			console.error('review delete error:', error);
			return fail(500, { error: 'Failed to delete review' });
		}
	}
};
;null as any as PageServerLoad;;null as any as Actions;