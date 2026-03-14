// @ts-nocheck
import type { Actions, PageServerLoad } from './$types';
import { fail, redirect } from '@sveltejs/kit';
import pool from '$lib/db';
import { randomUUID } from 'node:crypto';
import { saveUploadedImage } from '$lib/server/upload';

export const load = async () => {
	const [categories] = await pool.query<any[]>('SELECT id, name FROM categories WHERE status = "ACTIVE" ORDER BY name ASC');
	return { categories };
};

export const actions = {
	create: async ({ request }: import('./$types').RequestEvent) => {
		const form = await request.formData();
		const title = String(form.get('title') || '');
		const slug = String(form.get('slug') || '');
		const short_description = String(form.get('short_description') || '') || null;
		const description = String(form.get('description') || '') || null;
		const base_price = Number(form.get('base_price') || 0);
		const currency_code = String(form.get('currency_code') || 'TRY');
		const badge_label = String(form.get('badge_label') || '') || null;
		const status = String(form.get('status') || 'DRAFT');
		const is_new = form.get('is_new') === 'on' ? 1 : 0;
		const is_featured_global = form.get('is_featured_global') === 'on' ? 1 : 0;
		const selectedCategories = form.getAll('category_ids').map(String);
		const imageFile = form.get('image');

		if (!title || !slug) return fail(400, { error: 'Title and slug required' });

		let imageUrl: string | null = null;
		if (imageFile instanceof File && imageFile.size > 0) {
			try {
				imageUrl = await saveUploadedImage(imageFile, 'products');
			} catch (error) {
				console.error('product image upload failed', error);
				return fail(400, { error: 'Invalid product image' });
			}
		}

		const conn = await pool.getConnection();
		try {
			const productId = randomUUID();
			await conn.beginTransaction();
			await conn.query(
				`INSERT INTO products (id, title, slug, short_description, description, base_price, currency_code, badge_label, status, is_new, is_featured_global)
				 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
				[productId, title, slug, short_description, description, base_price, currency_code, badge_label, status, is_new, is_featured_global]
			);

			if (selectedCategories.length > 0) {
				for (const categoryId of selectedCategories) {
					await conn.query(
						'INSERT INTO product_categories (id, product_id, category_id, is_primary) VALUES (UUID(), ?, ?, ?)',
						[productId, categoryId, 0]
					);
				}
			}

			if (imageUrl) {
				await conn.query(
					`INSERT INTO product_media (id, product_id, media_type, url, alt_text, is_primary, display_order)
					 VALUES (UUID(), ?, 'MAIN', ?, ?, 1, 0)`,
					[productId, imageUrl, title]
				);
			}

			await conn.commit();
		} catch (e) {
			await conn.rollback();
			console.error('create product failed', e);
			return fail(500, { error: 'Failed to create product' });
		} finally {
			conn.release();
		}

		throw redirect(303, '/admin/products');
	}
};
;null as any as PageServerLoad;;null as any as Actions;