// @ts-nocheck
import type { PageServerLoad, Actions } from './$types';
import pool from '$lib/db';
import { fail } from '@sveltejs/kit';
import { randomUUID } from 'node:crypto';
import { saveUploadedImage } from '$lib/server/upload';

export const load = async () => {
	try {
		const [collections] = await pool.query(`
			SELECT
				c.*,
				(
					SELECT cm.url
					FROM collection_media cm
					WHERE cm.collection_id = c.id AND cm.media_type = 'COVER'
					ORDER BY cm.is_primary DESC, cm.display_order ASC, cm.created_at ASC
					LIMIT 1
				) AS cover_image
			FROM collections c
			ORDER BY c.created_at DESC
		`);
		return { collections };
	} catch (e) {
		console.error('Error loading collections:', e);
		return { collections: [] };
	}
};

export const actions = {
	save: async ({ request }: import('./$types').RequestEvent) => {
		const formData = await request.formData();
		const id = formData.get('id') as string;
		const title = formData.get('title') as string;
		const slug = formData.get('slug') as string;
		const subtitle = formData.get('subtitle') as string;
		const description = formData.get('description') as string;
		const hero_text = formData.get('hero_text') as string;
		const accent = formData.get('accent') as string;
		const status = formData.get('status') as string || 'DRAFT';
		const start_at = formData.get('start_at') as string || null;
		const end_at = formData.get('end_at') as string || null;
		const coverImageFile = formData.get('cover_image');

		if (!title || !slug) {
			return fail(400, { error: 'Title and slug are required' });
		}

		let coverImageUrl: string | null = null;
		if (coverImageFile instanceof File && coverImageFile.size > 0) {
			try {
				coverImageUrl = await saveUploadedImage(coverImageFile, 'collections');
			} catch (error) {
				console.error('collection image upload failed', error);
				return fail(400, { error: 'Invalid collection image' });
			}
		}

		const conn = await pool.getConnection();
		try {
			await conn.beginTransaction();
			const collectionId = id || randomUUID();

			if (id) {
				await conn.query(
					`UPDATE collections SET title = ?, slug = ?, subtitle = ?, description = ?, hero_text = ?, accent = ?, status = ?, start_at = ?, end_at = ? WHERE id = ?`,
					[title, slug, subtitle || null, description || null, hero_text || null, accent || null, status, start_at, end_at, id]
				);
			} else {
				await conn.query(
					`INSERT INTO collections (id, title, slug, subtitle, description, hero_text, accent, status, start_at, end_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
					[collectionId, title, slug, subtitle || null, description || null, hero_text || null, accent || null, status, start_at, end_at]
				);
			}

			if (coverImageUrl) {
				const [existingCover] = await conn.query<any[]>(
					`SELECT id FROM collection_media WHERE collection_id = ? AND media_type = 'COVER' ORDER BY is_primary DESC, display_order ASC LIMIT 1`,
					[collectionId]
				);

				if (existingCover[0]?.id) {
					await conn.query(
						`UPDATE collection_media SET url = ?, alt_text = ?, is_primary = 1, display_order = 0 WHERE id = ?`,
						[coverImageUrl, title, existingCover[0].id]
					);
				} else {
					await conn.query(
						`INSERT INTO collection_media (id, collection_id, media_type, url, alt_text, is_primary, display_order) VALUES (UUID(), ?, 'COVER', ?, ?, 1, 0)`,
						[collectionId, coverImageUrl, title]
					);
				}
			}

			await conn.commit();
			return { success: true };
		} catch (error) {
			await conn.rollback();
			console.error('Error saving collection:', error);
			return fail(500, { error: 'Failed to save collection' });
		} finally {
			conn.release();
		}
	},

	delete: async ({ request }: import('./$types').RequestEvent) => {
		const formData = await request.formData();
		const id = formData.get('id') as string;

		if (!id) {
			return fail(400, { error: 'ID is required' });
		}

		try {
			await pool.query('DELETE FROM collections WHERE id = ?', [id]);
			return { success: true };
		} catch (error) {
			console.error('Error deleting collection:', error);
			return fail(500, { error: 'Failed to delete collection' });
		}
	}
};
;null as any as PageServerLoad;;null as any as Actions;