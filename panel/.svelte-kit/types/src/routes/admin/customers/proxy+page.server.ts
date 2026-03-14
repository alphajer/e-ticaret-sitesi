// @ts-nocheck
import type { PageServerLoad, Actions } from './$types';
import pool from '$lib/db';
import { fail } from '@sveltejs/kit';

export const load = async () => {
	const [customers] = await pool.query(`
		SELECT
			c.*,
			(SELECT COUNT(*) FROM orders WHERE customer_id = c.id) as order_count,
			(SELECT COALESCE(SUM(grand_total), 0) FROM orders WHERE customer_id = c.id) as total_spent
		FROM customers c
		ORDER BY c.created_at DESC
	`);

	return {
		customers
	};
};

export const actions = {
	save: async ({ request }: import('./$types').RequestEvent) => {
		const formData = await request.formData();
		const id = formData.get('id') as string;
		const full_name = formData.get('full_name') as string;
		const email = formData.get('email') as string;
		const phone = formData.get('phone') as string;

		if (!full_name || !email) {
			return fail(400, { error: 'Name and email are required' });
		}

		try {
			if (id) {
				await pool.query(
					`UPDATE customers SET full_name = ?, email = ?, phone = ? WHERE id = ?`,
					[full_name, email, phone || null, id]
				);
			} else {
				await pool.query(
					`INSERT INTO customers (id, full_name, email, phone) VALUES (UUID(), ?, ?, ?)`,
					[full_name, email, phone || null]
				);
			}
			return { success: true };
		} catch (error) {
			console.error('Error saving customer:', error);
			return fail(500, { error: 'Failed to save customer' });
		}
	},

	delete: async ({ request }: import('./$types').RequestEvent) => {
		const formData = await request.formData();
		const id = formData.get('id') as string;

		if (!id) {
			return fail(400, { error: 'ID is required' });
		}

		try {
			await pool.query('DELETE FROM customers WHERE id = ?', [id]);
			return { success: true };
		} catch (error) {
			console.error('Error deleting customer:', error);
			return fail(500, { error: 'Failed to delete customer' });
		}
	}
};
;null as any as PageServerLoad;;null as any as Actions;