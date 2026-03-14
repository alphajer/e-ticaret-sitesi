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
			<h1 class="text-2xl font-bold text-white">Sipariş {data.order.order_number}</h1>
			<p class="text-navy-400 mt-1">Sipariş detail page</p>
		</div>
		<a class="text-gold-400 hover:text-gold-300" href="/admin/orders">Geri</a>
	</div>

	<form method="POST" action="?/updateDurum" class="bg-navy-900 rounded-xl border border-navy-800 p-4 flex items-end gap-3">
		<div>
			<label for="od-status" class="block text-sm text-navy-300 mb-1">Durum</label>
			<select id="od-status" name="status" class="px-4 py-2 bg-navy-950 border border-navy-700 rounded-lg text-white">
				<option value="PREPARING" selected={data.order.status === 'PREPARING'}>Hazırlanıyor</option>
				<option value="SHIPPED" selected={data.order.status === 'SHIPPED'}>Kargoda</option>
				<option value="DELIVERED" selected={data.order.status === 'DELIVERED'}>Teslim Edildi</option>
				<option value="CANCELLED" selected={data.order.status === 'CANCELLED'}>İptal</option>
			</select>
		</div>
		<button class="px-4 py-2 bg-gold-500 text-black rounded-lg font-medium" type="submit">Güncelle</button>
	</form>

	<div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
		<div class="bg-navy-900 rounded-xl border border-navy-800 p-5 lg:col-span-2">
			<h2 class="text-lg font-semibold text-white mb-3">Öğeler</h2>
			<div class="overflow-x-auto">
				<table class="w-full">
					<thead class="bg-navy-800/50">
						<tr>
							<th class="px-4 py-2 text-left text-xs text-navy-300">Ürün</th>
							<th class="px-4 py-2 text-left text-xs text-navy-300">Stok Kodu</th>
							<th class="px-4 py-2 text-left text-xs text-navy-300">Adet</th>
							<th class="px-4 py-2 text-left text-xs text-navy-300">Birim</th>
							<th class="px-4 py-2 text-left text-xs text-navy-300">Satır</th>
						</tr>
					</thead>
					<tbody class="divide-y divide-navy-800">
						{#each data.items as item}
							<tr>
								<td class="px-4 py-3 text-sm text-white">{item.product_title}</td>
								<td class="px-4 py-3 text-sm text-navy-300">{item.sku || '-'}</td>
								<td class="px-4 py-3 text-sm text-navy-300">{item.quantity}</td>
								<td class="px-4 py-3 text-sm text-white">{currency(item.unit_price)}</td>
								<td class="px-4 py-3 text-sm text-white">{currency(item.line_total)}</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
		</div>
		<div class="bg-navy-900 rounded-xl border border-navy-800 p-5 space-y-2">
			<h2 class="text-lg font-semibold text-white mb-3">Özet</h2>
			<p class="text-navy-300 text-sm">Müşteri: <span class="text-white">{data.order.full_name || '-'}</span></p>
			<p class="text-navy-300 text-sm">E-posta: <span class="text-white">{data.order.email || '-'}</span></p>
			<p class="text-navy-300 text-sm">Adres: <span class="text-white">{data.order.address_line || '-'}</span></p>
			<hr class="border-navy-800" />
			<p class="text-navy-300 text-sm">Ara Toplam: <span class="text-white">{currency(data.order.subtotal)}</span></p>
			<p class="text-navy-300 text-sm">İndirim: <span class="text-white">{currency(data.order.discount_total)}</span></p>
			<p class="text-navy-300 text-sm">Kargo: <span class="text-white">{currency(data.order.shipping_total)}</span></p>
			<p class="text-navy-300 text-sm">Grand Toplam: <span class="text-gold-400 font-semibold">{currency(data.order.grand_total)}</span></p>
		</div>
	</div>
</div>


