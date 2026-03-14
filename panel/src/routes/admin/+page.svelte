<script lang="ts">
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	function formatCurrency(amount: number) {
		return new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(amount || 0);
	}

	function getStatusColor(status: string) {
		const colors: Record<string, string> = {
			PREPARING: 'bg-blue-500/20 text-blue-400',
			SHIPPED: 'bg-yellow-500/20 text-yellow-400',
			DELIVERED: 'bg-green-500/20 text-green-400',
			CANCELLED: 'bg-red-500/20 text-red-400'
		};
		return colors[status] || 'bg-gray-500/20 text-gray-400';
	}
</script>

<div class="space-y-8">
	<div>
		<h1 class="text-3xl font-bold text-white">Panel</h1>
		<p class="text-navy-300 mt-1">Yönetim özeti</p>
	</div>

	<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
		<div class="bg-navy-900 rounded-xl p-6 border border-navy-800">
			<p class="text-navy-400 text-sm">Toplam Sipariş</p>
			<p class="text-2xl font-bold text-white">{data.stats.totalOrders}</p>
		</div>
		<div class="bg-navy-900 rounded-xl p-6 border border-navy-800">
			<p class="text-navy-400 text-sm">Toplam Ciro</p>
			<p class="text-2xl font-bold text-white">{formatCurrency(Number(data.stats.totalRevenue))}</p>
		</div>
		<div class="bg-navy-900 rounded-xl p-6 border border-navy-800">
			<p class="text-navy-400 text-sm">Aktif Ürünler</p>
			<p class="text-2xl font-bold text-white">{data.stats.activeProducts}</p>
		</div>
		<div class="bg-navy-900 rounded-xl p-6 border border-navy-800">
			<p class="text-navy-400 text-sm">Pasif Ürünler</p>
			<p class="text-2xl font-bold text-white">{data.stats.passiveProducts}</p>
		</div>
		<div class="bg-navy-900 rounded-xl p-6 border border-navy-800">
			<p class="text-navy-400 text-sm">Müşteriler</p>
			<p class="text-2xl font-bold text-white">{data.stats.totalCustomers}</p>
		</div>
		<div class="bg-navy-900 rounded-xl p-6 border border-navy-800">
			<p class="text-navy-400 text-sm">Bekleyen Yorumlar</p>
			<p class="text-2xl font-bold text-white">{data.stats.pendingReviews}</p>
		</div>
	</div>

	<div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
		<div class="bg-navy-900 rounded-xl border border-navy-800 overflow-hidden">
			<div class="flex items-center justify-between p-6 border-b border-navy-800">
				<h2 class="text-lg font-semibold text-white">Son Siparişler</h2>
				<a href="/admin/orders" class="text-gold-400 hover:text-gold-300 text-sm font-medium">Tümünü gör</a>
			</div>
			<div class="overflow-x-auto">
				<table class="w-full">
					<thead class="bg-navy-800/50">
						<tr>
							<th class="px-6 py-3 text-left text-xs font-medium text-navy-300 uppercase tracking-wider">Sipariş</th>
							<th class="px-6 py-3 text-left text-xs font-medium text-navy-300 uppercase tracking-wider">Müşteri</th>
							<th class="px-6 py-3 text-left text-xs font-medium text-navy-300 uppercase tracking-wider">Toplam</th>
							<th class="px-6 py-3 text-left text-xs font-medium text-navy-300 uppercase tracking-wider">Durum</th>
						</tr>
					</thead>
					<tbody class="divide-y divide-navy-800">
						{#each data.recentOrders as order}
							<tr class="hover:bg-navy-800/30 transition-colors">
								<td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">{order.order_number}</td>
								<td class="px-6 py-4 whitespace-nowrap text-sm text-navy-300">{order.full_name || 'Misafir'}</td>
								<td class="px-6 py-4 whitespace-nowrap text-sm text-white font-medium">{formatCurrency(Number(order.grand_total))}</td>
								<td class="px-6 py-4 whitespace-nowrap">
									<span class="px-2 py-1 text-xs font-medium rounded-full {getStatusColor(order.status)}">{order.status}</span>
								</td>
							</tr>
						{:else}
							<tr>
								<td colspan="4" class="px-6 py-8 text-center text-navy-400">Henüz sipariş yok</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
		</div>

		<div class="bg-navy-900 rounded-xl border border-navy-800 overflow-hidden">
			<div class="flex items-center justify-between p-6 border-b border-navy-800">
				<h2 class="text-lg font-semibold text-white">En Çok Satanlar (30g)</h2>
				<a href="/admin/orders" class="text-gold-400 hover:text-gold-300 text-sm font-medium">Siparişler</a>
			</div>
			<div class="overflow-x-auto">
				<table class="w-full">
					<thead class="bg-navy-800/50">
						<tr>
							<th class="px-6 py-3 text-left text-xs font-medium text-navy-300 uppercase tracking-wider">#</th>
							<th class="px-6 py-3 text-left text-xs font-medium text-navy-300 uppercase tracking-wider">Ürün</th>
							<th class="px-6 py-3 text-left text-xs font-medium text-navy-300 uppercase tracking-wider">Satılan</th>
							<th class="px-6 py-3 text-left text-xs font-medium text-navy-300 uppercase tracking-wider">Ciro</th>
						</tr>
					</thead>
					<tbody class="divide-y divide-navy-800">
						{#each data.bestSellers as item, i}
							<tr class="hover:bg-navy-800/30 transition-colors">
								<td class="px-6 py-4 whitespace-nowrap text-sm text-gold-400 font-bold">{i + 1}</td>
								<td class="px-6 py-4 whitespace-nowrap text-sm text-white font-medium">{item.title}</td>
								<td class="px-6 py-4 whitespace-nowrap text-sm text-navy-300">{item.sold_qty}</td>
								<td class="px-6 py-4 whitespace-nowrap text-sm text-white font-medium">{formatCurrency(Number(item.revenue))}</td>
							</tr>
						{:else}
							<tr>
								<td colspan="4" class="px-6 py-8 text-center text-navy-400">Henüz satış yok</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
		</div>
	</div>
</div>
