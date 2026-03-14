// @ts-nocheck
import type { Actions, PageServerLoad } from './$types';
import { fail } from '@sveltejs/kit';
import pool from '$lib/db';

export const load = async () => {
	const [sections] = await pool.query('SELECT * FROM home_sections ORDER BY display_order ASC, created_at DESC');
	return { sections };
};

export const actions = {
	save: async ({ request }: import('./$types').RequestEvent) => {
		const form = await request.formData();
		const id = String(form.get('id') || '');
		const section_key = String(form.get('section_key') || '');
		const section_type = String(form.get('section_type') || 'BANNER');
		const title = String(form.get('title') || '') || null;
		const subtitle = String(form.get('subtitle') || '') || null;
		const status = String(form.get('status') || 'ACTIVE');
		const display_order = Number(form.get('display_order') || 0);
		const config_json = String(form.get('config_json') || '{}');
		const starts_at = String(form.get('starts_at') || '') || null;
		const ends_at = String(form.get('ends_at') || '') || null;

		if (!section_key || !section_type) return fail(400, { error: 'Missing required fields' });

		try {
			if (id) {
				await pool.query(
					`UPDATE home_sections SET section_key=?, section_type=?, title=?, subtitle=?, status=?, display_order=?, config_json=?, starts_at=?, ends_at=? WHERE id=?`,
					[section_key, section_type, title, subtitle, status, display_order, config_json, starts_at, ends_at, id]
				);
			} else {
				await pool.query(
					`INSERT INTO home_sections (id, section_key, section_type, title, subtitle, status, display_order, config_json, starts_at, ends_at) VALUES (UUID(), ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
					[section_key, section_type, title, subtitle, status, display_order, config_json, starts_at, ends_at]
				);
			}
			return { success: true };
		} catch (error) {
			console.error('home section save error:', error);
			return fail(500, { error: 'Failed to save section' });
		}
	},
	delete: async ({ request }: import('./$types').RequestEvent) => {
		const form = await request.formData();
		const id = String(form.get('id') || '');
		if (!id) return fail(400, { error: 'id required' });
		try {
			await pool.query('DELETE FROM home_sections WHERE id = ?', [id]);
			return { success: true };
		} catch (error) {
			console.error('home section delete error:', error);
			return fail(500, { error: 'Failed to delete section' });
		}
	}
};
;null as any as PageServerLoad;;null as any as Actions;