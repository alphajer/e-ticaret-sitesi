// @ts-nocheck
import type { Actions, PageServerLoad } from './$types';
import { error, fail } from '@sveltejs/kit';
import pool from '$lib/db';

export const load = async ({ params }: Parameters<PageServerLoad>[0]) => {
	const [orders] = await pool.query<any[]>(
		`
		SELECT o.*, c.full_name, c.email, c.phone
		FROM orders o
		LEFT JOIN customers c ON c.id = o.customer_id
		WHERE o.id = ?
		LIMIT 1
	`,
		[params.id]
	);

	if (!orders[0]) throw error(404, 'Order not found');

	const [items] = await pool.query<any[]>(
		`
		SELECT oi.*, p.title as product_title, v.sku
		FROM order_items oi
		JOIN products p ON p.id = oi.product_id
		LEFT JOIN product_variants v ON v.id = oi.variant_id
		WHERE oi.order_id = ?
	`,
		[params.id]
	);

	return { order: orders[0], items };
};

export const actions = {
	updateStatus: async ({ request, params }: import('./$types').RequestEvent) => {
		const form = await request.formData();
		const status = String(form.get('status') || 'PREPARING');
		const valid = ['PREPARING', 'SHIPPED', 'DELIVERED', 'CANCELLED'];
		if (!valid.includes(status)) return fail(400, { error: 'Invalid status' });
		await pool.query('UPDATE orders SET status = ? WHERE id = ?', [status, params.id]);
		return { success: true };
	}
};
;null as any as Actions;