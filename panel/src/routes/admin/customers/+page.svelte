<script lang="ts">
	import DataTable from '$lib/components/DataTable.svelte';
	import FilterBar from '$lib/components/FilterBar.svelte';
	import Badge from '$lib/components/Badge.svelte';
	import Modal from '$lib/components/Modal.svelte';
	import Button from '$lib/components/Button.svelte';
	import ConfirmDialog from '$lib/components/ConfirmDialog.svelte';
	import type { PageData } from './$types';

	interface Customer {
		id: string;
		full_name: string;
		email: string;
		phone: string | null;
		created_at: string;
		order_count: number;
		total_spent: number;
	}

	let { data }: { data: PageData } = $props();
	let customers = $derived(data.customers as Customer[]);
	let loading = $state(false);
	let searchQuery = $state('');

	let showModal = $state(false);
	let showDeleteDialog = $state(false);
	let editingCustomer: Customer | null = $state(null);
	let saving = $state(false);
	let deletingId = $state('');
	let selectedCustomer = $state<Customer | null>(null);
	let showDetailModal = $state(false);

	let formData = $state({
		full_name: '',
		email: '',
		phone: ''
	});

	const columns = [
		{ key: 'full_name', label: 'Müşteri', sortable: true },
		{ key: 'email', label: 'E-posta', sortable: true },
		{ key: 'phone', label: 'Telefon', width: '140px' },
		{ key: 'orders', label: 'Sipariş', width: '100px' },
		{ key: 'spent', label: 'Toplam Harcama', sortable: true, width: '140px' },
		{ key: 'created_at', label: 'Kayıt Tarihi', sortable: true, width: '140px' },
		{ key: 'actions', label: '', width: '120px' }
	];

	function filteredData() {
		if (!searchQuery) return customers;
		const query = searchQuery.toLowerCase();
		return customers.filter(c =>
			c.full_name.toLowerCase().includes(query) ||
			c.email.toLowerCase().includes(query) ||
			(c.phone && c.phone.includes(query))
		);
	}

	function formatCurrency(amount: number) {
		return new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(amount);
	}

	function formatDate(date: string) {
		return new Date(date).toLocaleDateString('tr-TR', {
			day: '2-digit',
			month: '2-digit',
			year: 'numeric'
		});
	}

	function openAddModal() {
		editingCustomer = null;
		formData = { full_name: '', email: '', phone: '' };
		showModal = true;
	}

	function openEditModal(customer: Customer) {
		editingCustomer = customer;
		formData = {
			full_name: customer.full_name,
			email: customer.email,
			phone: customer.phone || ''
		};
		showModal = true;
	}

	function openDetail(customer: Customer) {
		selectedCustomer = customer;
		showDetailModal = true;
	}

	function openDeleteDialog(id: string) {
		deletingId = id;
		showDeleteDialog = true;
	}

	let formEl: HTMLFormElement;

	async function handleSave() {
		saving = true;
		const formDataObj = new FormData(formEl);
		try {
			const response = await fetch('?/save', { method: 'POST', body: formDataObj });
			if (response.ok) {
				showModal = false;
				window.location.reload();
			} else {
				alert('Kaydetme sırasında hata oluştu');
			}
		} catch (e) {
			console.error(e);
			alert('Kaydetme sırasında hata oluştu');
		} finally {
			saving = false;
		}
	}

	async function handleDelete() {
		try {
			const formData = new FormData();
			formData.append('id', deletingId);
			const response = await fetch('?/delete', { method: 'POST', body: formData });
			if (response.ok) {
				window.location.reload();
			} else {
				alert('Silme sırasında hata oluştu');
			}
		} catch (e) {
			console.error(e);
			alert('Silme sırasında hata oluştu');
		}
	}
</script>

<div class="space-y-6">
	<div class="flex items-center justify-between">
		<div>
			<h1 class="text-2xl font-bold text-white">Müşteriler</h1>
			<p class="text-navy-400 mt-1">Müşterileri yönetin</p>
		</div>
	</div>

	<FilterBar onSearch={(q) => searchQuery = q} searchPlaceholder="Müşteri ara...">
		{#snippet actions()}
			<Button onclick={openAddModal}>
				<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
				</svg>
				Yeni Müşteri
			</Button>
		{/snippet}
	</FilterBar>

	<DataTable {columns} data={filteredData()} {loading} emptyMessage="Müşteri bulunamadı">
		{#snippet children({ row })}
			<td class="px-6 py-4">
				<a href={'/admin/customers/' + row.id} class="text-left hover:text-gold-400 transition-colors block">
					<div class="text-sm font-medium text-white">{row.full_name}</div>
				</a>
			</td>
			<td class="px-6 py-4 text-sm text-navy-400">{row.email}</td>
			<td class="px-6 py-4 text-sm text-navy-400">{row.phone || '-'}</td>
			<td class="px-6 py-4 text-sm text-white">{row.order_count}</td>
			<td class="px-6 py-4 text-sm font-medium text-gold-400">{formatCurrency(row.total_spent)}</td>
			<td class="px-6 py-4 text-sm text-navy-400">{formatDate(row.created_at)}</td>
			<td class="px-6 py-4 text-right">
				<div class="flex items-center justify-end gap-1">
					<button onclick={() => openEditModal(row)} class="p-1.5 rounded-lg text-navy-400 hover:text-white hover:bg-navy-800" title="Düzenle">
						<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
						</svg>
					</button>
					<button onclick={() => openDeleteDialog(row.id)} class="p-1.5 rounded-lg text-navy-400 hover:text-red-400 hover:bg-navy-800" title="Sil">
						<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
						</svg>
					</button>
				</div>
			</td>
		{/snippet}
	</DataTable>
</div>

<!-- Add/Edit Modal -->
<Modal bind:open={showModal} title={editingCustomer ? 'Müşteri Düzenle' : 'Yeni Müşteri'} size="md" onClose={() => showModal = false}>
	{#snippet children()}
		<form bind:this={formEl} onsubmit={(e) => { e.preventDefault(); handleSave(); }} class="space-y-4">
			<input type="hidden" name="id" value={editingCustomer?.id || ''} />
			<div>
				<label class="block text-sm font-medium text-navy-300 mb-1">Ad Soyad *</label>
				<input name="full_name" type="text" bind:value={formData.full_name} required class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" />
			</div>
			<div>
				<label class="block text-sm font-medium text-navy-300 mb-1">E-posta *</label>
				<input name="email" type="email" bind:value={formData.email} required class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" />
			</div>
			<div>
				<label class="block text-sm font-medium text-navy-300 mb-1">Telefon</label>
				<input name="phone" type="tel" bind:value={formData.phone} class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" />
			</div>
			<div class="flex justify-end gap-3 pt-4">
				<Button variant="secondary" onclick={() => showModal = false} type="button">İptal</Button>
				<Button variant="primary" loading={saving} type="submit">{editingCustomer ? 'Güncelle' : 'Kaydet'}</Button>
			</div>
		</form>
	{/snippet}
</Modal>

<!-- Detail Modal -->
<Modal bind:open={showDetailModal} title="Müşteri Detayı" size="md" onClose={() => showDetailModal = false}>
	{#snippet children()}
		{#if selectedCustomer}
			<div class="space-y-4">
				<div class="grid grid-cols-2 gap-4">
					<div>
						<span class="text-xs text-navy-500">Ad Soyad</span>
						<p class="text-white font-medium">{selectedCustomer.full_name}</p>
					</div>
					<div>
						<span class="text-xs text-navy-500">E-posta</span>
						<p class="text-white">{selectedCustomer.email}</p>
					</div>
					<div>
						<span class="text-xs text-navy-500">Telefon</span>
						<p class="text-white">{selectedCustomer.phone || '-'}</p>
					</div>
					<div>
						<span class="text-xs text-navy-500">Kayıt Tarihi</span>
						<p class="text-white">{formatDate(selectedCustomer.created_at)}</p>
					</div>
				</div>
				<div class="border-t border-navy-700 pt-4 mt-4">
					<div class="grid grid-cols-2 gap-4">
						<div class="bg-navy-800 rounded-lg p-4">
							<span class="text-xs text-navy-400">Toplam Sipariş</span>
							<p class="text-2xl font-bold text-white">{selectedCustomer.order_count}</p>
						</div>
						<div class="bg-navy-800 rounded-lg p-4">
							<span class="text-xs text-navy-400">Toplam Harcama</span>
							<p class="text-2xl font-bold text-gold-400">{formatCurrency(selectedCustomer.total_spent)}</p>
						</div>
					</div>
				</div>
			</div>
		{/if}
	{/snippet}
</Modal>

<ConfirmDialog bind:open={showDeleteDialog} title="Müşteri Sil" message="Bu müşteriyi silmek istediğinizden emin misiniz?" confirmText="Sil" onConfirm={handleDelete} onCancel={() => showDeleteDialog = false} />
