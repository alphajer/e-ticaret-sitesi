<script lang="ts">
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	function currency(value: number) {
		return new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(Number(value || 0));
	}
</script>

<div class="space-y-6">
	<div class="flex items-center justify-between">
		<div>
			<h1 class="text-2xl font-bold text-white">{data.customer.full_name}</h1>
			<p class="text-navy-400 mt-1">{data.customer.email}</p>
		</div>
		<a class="text-gold-400 hover:text-gold-300" href="/admin/customers">Geri</a>
	</div>

	<div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
		<div class="bg-navy-900 rounded-xl border border-navy-800 p-5">
			<h2 class="text-lg font-semibold text-white mb-2">Profil</h2>
			<p class="text-sm text-navy-300">Telefon: <span class="text-white">{data.customer.phone || '-'}</span></p>
			<p class="text-sm text-navy-300">Oluşturulma: <span class="text-white">{String(data.customer.created_at).slice(0, 19)}</span></p>
		</div>
		<div class="bg-navy-900 rounded-xl border border-navy-800 p-5 lg:col-span-2">
			<h2 class="text-lg font-semibold text-white mb-2">Siparişs</h2>
			<div class="overflow-x-auto">
				<table class="w-full">
					<thead class="bg-navy-800/50">
						<tr>
							<th class="px-4 py-2 text-left text-xs text-navy-300">Sipariş</th>
							<th class="px-4 py-2 text-left text-xs text-navy-300">Durum</th>
							<th class="px-4 py-2 text-left text-xs text-navy-300">Toplam</th>
							<th class="px-4 py-2 text-left text-xs text-navy-300">Tarih</th>
						</tr>
					</thead>
					<tbody class="divide-y divide-navy-800">
						{#each data.orders as order}
							<tr>
								<td class="px-4 py-3 text-sm text-white"><a class="hover:text-gold-400" href={'/admin/orders/' + order.id}>{order.order_number}</a></td>
								<td class="px-4 py-3 text-sm text-navy-300">{order.status}</td>
								<td class="px-4 py-3 text-sm text-white">{currency(order.grand_total)}</td>
								<td class="px-4 py-3 text-sm text-navy-300">{String(order.created_at).slice(0, 19)}</td>
							</tr>
						{:else}
							<tr><td colspan="4" class="px-4 py-6 text-center text-navy-400">Sipariş yok</td></tr>
						{/each}
					</tbody>
				</table>
			</div>
		</div>
	</div>

	<div class="bg-navy-900 rounded-xl border border-navy-800 p-5">
		<h2 class="text-lg font-semibold text-white mb-2">Yorumlar</h2>
		<div class="overflow-x-auto">
			<table class="w-full">
				<thead class="bg-navy-800/50">
					<tr>
						<th class="px-4 py-2 text-left text-xs text-navy-300">Ürün</th>
						<th class="px-4 py-2 text-left text-xs text-navy-300">Puan</th>
						<th class="px-4 py-2 text-left text-xs text-navy-300">Durum</th>
						<th class="px-4 py-2 text-left text-xs text-navy-300">Tarih</th>
					</tr>
				</thead>
				<tbody class="divide-y divide-navy-800">
					{#each data.reviews as review}
						<tr>
							<td class="px-4 py-3 text-sm text-white">{review.product_title}</td>
							<td class="px-4 py-3 text-sm text-white">{review.rating}/5</td>
							<td class="px-4 py-3 text-sm text-navy-300">{review.status}</td>
							<td class="px-4 py-3 text-sm text-navy-300">{String(review.created_at).slice(0, 19)}</td>
						</tr>
					{:else}
						<tr><td colspan="4" class="px-4 py-6 text-center text-navy-400">Yorum yok</td></tr>
					{/each}
				</tbody>
			</table>
		</div>
	</div>
</div>

