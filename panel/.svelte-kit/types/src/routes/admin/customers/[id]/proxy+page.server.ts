// @ts-nocheck
import type { PageServerLoad } from './$types';
import { error } from '@sveltejs/kit';
import pool from '$lib/db';

export const load = async ({ params }: Parameters<PageServerLoad>[0]) => {
	const [customers] = await pool.query<any[]>('SELECT * FROM customers WHERE id = ? LIMIT 1', [params.id]);
	if (!customers[0]) throw error(404, 'Customer not found');

	const [orders] = await pool.query<any[]>(
		'SELECT id, order_number, status, grand_total, created_at FROM orders WHERE customer_id = ? ORDER BY created_at DESC',
		[params.id]
	);

	const [reviews] = await pool.query<any[]>(
		`
		SELECT r.id, r.rating, r.status, r.created_at, p.title as product_title
		FROM reviews r
		JOIN products p ON p.id = r.product_id
		WHERE r.customer_id = ?
		ORDER BY r.created_at DESC
	`,
		[params.id]
	);

	return { customer: customers[0], orders, reviews };
};
