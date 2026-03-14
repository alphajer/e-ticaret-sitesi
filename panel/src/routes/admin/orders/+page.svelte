<script lang="ts">
	import DataTable from '$lib/components/DataTable.svelte';
	import FilterBar from '$lib/components/FilterBar.svelte';
	import Badge from '$lib/components/Badge.svelte';
	import Modal from '$lib/components/Modal.svelte';
	import Button from '$lib/components/Button.svelte';
	import type { PageData } from './$types';

	interface Order {
		id: string;
		order_number: string;
		customer_id: string | null;
		full_name: string | null;
		email: string | null;
		phone: string | null;
		subtotal: number;
		discount_total: number;
		shipping_total: number;
		grand_total: number;
		status: 'PREPARING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED';
		created_at: string;
		item_count: number;
	}

	type BadgeVariant = 'success' | 'warning' | 'danger' | 'info' | 'neutral';

	let { data }: { data: PageData } = $props();
	let orders = $derived(data.orders as Order[]);
	let loading = $state(false);
	let searchQuery = $state('');
	let statusFilter = $state('');

	let selectedOrder = $state<Order | null>(null);
	let showDetailModal = $state(false);

	const columns = [
		{ key: 'order_number', label: 'Sipariş No', sortable: true },
		{ key: 'customer', label: 'Müşteri', sortable: true },
		{ key: 'items', label: 'Kalem', width: '80px' },
		{ key: 'total', label: 'Tutar', sortable: true, width: '120px' },
		{ key: 'status', label: 'Durum', width: '130px' },
		{ key: 'date', label: 'Tarih', sortable: true, width: '150px' },
		{ key: 'actions', label: '', width: '100px' }
	];

	function filteredData() {
		let result = orders;
		if (searchQuery) {
			const query = searchQuery.toLowerCase();
			result = result.filter(o =>
				o.order_number.toLowerCase().includes(query) ||
				(o.full_name && o.full_name.toLowerCase().includes(query)) ||
				(o.email && o.email.toLowerCase().includes(query))
			);
		}
		if (statusFilter) {
			result = result.filter(o => o.status === statusFilter);
		}
		return result;
	}

	function formatCurrency(amount: number) {
		return new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(amount);
	}

	function formatDate(date: string) {
		return new Date(date).toLocaleDateString('tr-TR', {
			day: '2-digit',
			month: '2-digit',
			year: 'numeric',
			hour: '2-digit',
			minute: '2-digit'
		});
	}

	function getStatusColor(status: string): BadgeVariant {
		const colors: Record<string, BadgeVariant> = {
			'PREPARING': 'warning',
			'SHIPPED': 'info',
			'DELIVERED': 'success',
			'CANCELLED': 'danger'
		};
		return colors[status] || 'neutral';
	}

	function getStatusLabel(status: string) {
		const labels: Record<string, string> = {
			'PREPARING': 'Hazırlanıyor',
			'SHIPPED': 'Kargoda',
			'DELIVERED': 'Teslim Edildi',
			'CANCELLED': 'İptal'
		};
		return labels[status] || status;
	}

	async function openDetail(order: Order) {
		selectedOrder = order;
		showDetailModal = true;
	}

	async function updateStatus(orderId: string, status: string) {
		try {
			const formData = new FormData();
			formData.append('id', orderId);
			formData.append('status', status);
			const response = await fetch('?/updateStatus', { method: 'POST', body: formData });
			if (response.ok) {
				window.location.reload();
			}
		} catch (e) {
			console.error(e);
			alert('Durum güncellenirken hata oluştu');
		}
	}
</script>

<div class="space-y-6">
	<!-- Header -->
	<div class="flex items-center justify-between">
		<div>
			<h1 class="text-2xl font-bold text-white">Siparişler</h1>
			<p class="text-navy-400 mt-1">Siparişleri yönetin</p>
		</div>
	</div>

	<!-- Filter Bar -->
	<FilterBar
		onSearch={(q) => searchQuery = q}
		searchPlaceholder="Sipariş no veya müşteri ara..."
	>
		<select
			bind:value={statusFilter}
			class="px-4 py-2 bg-navy-900 border border-navy-700 rounded-lg text-white focus:outline-none focus:border-gold-400"
		>
			<option value="">Tüm Durumlar</option>
			<option value="PREPARING">Hazırlanıyor</option>
			<option value="SHIPPED">Kargoda</option>
			<option value="DELIVERED">Teslim Edildi</option>
			<option value="CANCELLED">İptal</option>
		</select>
	</FilterBar>

	<!-- Data Table -->
	<DataTable {columns} data={filteredData()} {loading} emptyMessage="Sipariş bulunamadı">
		{#snippet children({ row })}
			<td class="px-6 py-4 whitespace-nowrap">
				<span class="text-sm font-medium text-white">{row.order_number}</span>
			</td>
			<td class="px-6 py-4">
				<div class="flex flex-col">
					<span class="text-sm text-white">{row.full_name || 'Misafir'}</span>
					{#if row.email}
						<span class="text-xs text-navy-500">{row.email}</span>
					{/if}
				</div>
			</td>
			<td class="px-6 py-4 whitespace-nowrap text-sm text-navy-400">
				{row.item_count} kalem
			</td>
			<td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">
				{formatCurrency(row.grand_total)}
			</td>
			<td class="px-6 py-4 whitespace-nowrap">
				<Badge variant={getStatusColor(row.status)}>
					{getStatusLabel(row.status)}
				</Badge>
			</td>
			<td class="px-6 py-4 whitespace-nowrap text-sm text-navy-400">
				{formatDate(row.created_at)}
			</td>
			<td class="px-6 py-4 whitespace-nowrap text-right">
				<div class="flex items-center justify-end gap-2">
					<a
						href={'/admin/orders/' + row.id}
						class="p-1.5 rounded-lg text-navy-400 hover:text-white hover:bg-navy-800"
						title="Detay"
					>
						<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
						</svg>
					</a>
					<select
						value={row.status}
						onchange={(e) => updateStatus(row.id, e.currentTarget.value)}
						class="px-2 py-1 text-xs bg-navy-900 border border-navy-700 rounded text-white focus:outline-none focus:border-gold-400"
					>
						<option value="PREPARING">Hazırlanıyor</option>
						<option value="SHIPPED">Kargoya Ver</option>
						<option value="DELIVERED">Teslim Edildi</option>
						<option value="CANCELLED">İptal Et</option>
					</select>
				</div>
			</td>
		{/snippet}
	</DataTable>
</div>

<!-- Order Detail Modal -->
<Modal bind:open={showDetailModal} title="Sipariş Detayı" size="lg" onClose={() => showDetailModal = false}>
	{#snippet children()}
		{#if selectedOrder}
			<div class="space-y-6">
				<!-- Order Info -->
				<div class="grid grid-cols-2 gap-4">
					<div>
						<h4 class="text-sm font-medium text-navy-400">Sipariş No</h4>
						<p class="text-white font-medium">{selectedOrder.order_number}</p>
					</div>
					<div>
						<h4 class="text-sm font-medium text-navy-400">Durum</h4>
						<Badge variant={getStatusColor(selectedOrder.status)}>
							{getStatusLabel(selectedOrder.status)}
						</Badge>
					</div>
					<div>
						<h4 class="text-sm font-medium text-navy-400">Tarih</h4>
						<p class="text-white">{formatDate(selectedOrder.created_at)}</p>
					</div>
				</div>

				<!-- Customer Info -->
				<div class="border-t border-navy-700 pt-4">
					<h4 class="text-sm font-medium text-navy-400 mb-2">Müşteri Bilgileri</h4>
					<div class="grid grid-cols-2 gap-2">
						<div>
							<span class="text-xs text-navy-500">Ad Soyad</span>
							<p class="text-white">{selectedOrder.full_name || '-'}</p>
						</div>
						<div>
							<span class="text-xs text-navy-500">E-posta</span>
							<p class="text-white">{selectedOrder.email || '-'}</p>
						</div>
						<div>
							<span class="text-xs text-navy-500">Telefon</span>
							<p class="text-white">{selectedOrder.phone || '-'}</p>
						</div>
					</div>
				</div>

				<!-- Order Summary -->
				<div class="border-t border-navy-700 pt-4">
					<h4 class="text-sm font-medium text-navy-400 mb-2">Sipariş Özeti</h4>
					<div class="space-y-2">
						<div class="flex justify-between text-sm">
							<span class="text-navy-400">Ara Toplam</span>
							<span class="text-white">{formatCurrency(selectedOrder.subtotal)}</span>
						</div>
						{#if selectedOrder.discount_total > 0}
							<div class="flex justify-between text-sm">
								<span class="text-navy-400">İndirim</span>
								<span class="text-green-400">-{formatCurrency(selectedOrder.discount_total)}</span>
							</div>
						{/if}
						<div class="flex justify-between text-sm">
							<span class="text-navy-400">Kargo</span>
							<span class="text-white">{formatCurrency(selectedOrder.shipping_total)}</span>
						</div>
						<div class="flex justify-between font-medium pt-2 border-t border-navy-700">
							<span class="text-white">Genel Toplam</span>
							<span class="text-gold-400">{formatCurrency(selectedOrder.grand_total)}</span>
						</div>
					</div>
				</div>
			</div>
		{/if}
	{/snippet}

	{#snippet footer()}
		<div class="flex justify-end">
			<Button variant="secondary" onclick={() => showDetailModal = false}>Kapat</Button>
		</div>
	{/snippet}
</Modal>
