<script lang="ts">
	import { enhance } from '$app/forms';
	import DataTable from '$lib/components/DataTable.svelte';
	import Modal from '$lib/components/Modal.svelte';
	import FilterBar from '$lib/components/FilterBar.svelte';
	import Button from '$lib/components/Button.svelte';
	import Badge from '$lib/components/Badge.svelte';
	import ConfirmDialog from '$lib/components/ConfirmDialog.svelte';
	import type { PageData } from './$types';

	interface Category {
		id: string;
		slug: string;
		name: string;
		description: string | null;
		icon_key: string | null;
		status: 'ACTIVE' | 'PASSIVE';
		display_order: number;
	}

	let { data }: { data: PageData } = $props();
	let categories = $derived(data.categories as Category[]);
	let loading = $state(false);
	let searchQuery = $state('');

	// Modal states
	let showModal = $state(false);
	let showDeleteDialog = $state(false);
	let editingCategory: Category | null = $state(null);
	let saving = $state(false);

	// Form data
	let formData = $state({
		name: '',
		slug: '',
		description: '',
		icon_key: '',
		display_order: 0,
		status: 'ACTIVE' as 'ACTIVE' | 'PASSIVE'
	});

	// Delete state
	let deletingId: string = $state('');

	const columns = [
		{ key: 'icon_key', label: 'İkon', width: '80px' },
		{ key: 'name', label: 'Ad', sortable: true },
		{ key: 'slug', label: 'Slug', sortable: true },
		{ key: 'display_order', label: 'Sıra', sortable: true, width: '100px' },
		{ key: 'status', label: 'Durum', width: '120px' },
		{ key: 'actions', label: '', width: '150px' }
	];

	function filteredData() {
		if (!searchQuery) return categories;
		const query = searchQuery.toLowerCase();
		return categories.filter(c =>
			c.name.toLowerCase().includes(query) ||
			c.slug.toLowerCase().includes(query)
		);
	}

	let saveForm: HTMLFormElement;

	async function handleSave() {
		saving = true;
		const formDataObj = new FormData(saveForm);
		try {
			const response = await fetch('?/save', {
				method: 'POST',
				body: formDataObj
			});
			if (response.ok) {
				showModal = false;
				window.location.reload();
			} else {
				alert('Kaydetme sırasında hata oluştu');
			}
		} catch (error) {
			console.error('Error saving category:', error);
			alert('Kaydetme sırasında hata oluştu');
		} finally {
			saving = false;
		}
	}

	async function handleDelete() {
		try {
			const formData = new FormData();
			formData.append('id', deletingId);
			const response = await fetch('?/delete', {
				method: 'POST',
				body: formData
			});
			if (response.ok) {
				window.location.reload();
			} else {
				alert('Silme sırasında hata oluştu');
			}
		} catch (error) {
			console.error('Error deleting category:', error);
			alert('Silme sırasında hata oluştu');
		}
	}

	function openAddModal() {
		editingCategory = null;
		formData = {
			name: '',
			slug: '',
			description: '',
			icon_key: '',
			display_order: 0,
			status: 'ACTIVE'
		};
		showModal = true;
	}

	function openEditModal(category: Category) {
		editingCategory = category;
		formData = {
			name: category.name,
			slug: category.slug,
			description: category.description || '',
			icon_key: category.icon_key || '',
			display_order: category.display_order,
			status: category.status
		};
		showModal = true;
	}

	function openDeleteDialog(id: string) {
		deletingId = id;
		showDeleteDialog = true;
	}
</script>

<div class="space-y-6">
	<!-- Header -->
	<div class="flex items-center justify-between">
		<div>
			<h1 class="text-2xl font-bold text-white">Kategoriler</h1>
			<p class="text-navy-400 mt-1">Ürün kategorilerini yönetin</p>
		</div>
	</div>

	<!-- Filter Bar -->
	<FilterBar
		onSearch={(q) => searchQuery = q}
		searchPlaceholder="Kategori ara..."
	>
		{#snippet actions()}
			<Button onclick={openAddModal}>
				<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
				</svg>
				Yeni Kategori
			</Button>
		{/snippet}
	</FilterBar>

	<!-- Data Table -->
	<DataTable
		{columns}
		data={filteredData()}
		{loading}
		emptyMessage="Kategori bulunamadı"
	>
		{#snippet children({ row })}
			<td class="px-6 py-4 whitespace-nowrap">
				{#if row.icon_key}
					<div class="w-8 h-8 rounded-lg bg-navy-800 flex items-center justify-center text-navy-300">
						<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d={row.icon_key} />
						</svg>
					</div>
				{:else}
					<div class="w-8 h-8 rounded-lg bg-navy-800 flex items-center justify-center">
						<svg class="w-4 h-4 text-navy-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 10h16M4 14h16M4 18h16" />
						</svg>
					</div>
				{/if}
			</td>
			<td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">
				{row.name}
			</td>
			<td class="px-6 py-4 whitespace-nowrap text-sm text-navy-400">
				{row.slug}
			</td>
			<td class="px-6 py-4 whitespace-nowrap text-sm text-navy-400">
				{row.display_order}
			</td>
			<td class="px-6 py-4 whitespace-nowrap">
				{#if row.status === 'ACTIVE'}
					<Badge variant="success">Aktif</Badge>
				{:else}
					<Badge variant="danger">Pasif</Badge>
				{/if}
			</td>
			<td class="px-6 py-4 whitespace-nowrap text-right">
				<div class="flex items-center justify-end gap-2">
					<button
						onclick={() => openEditModal(row)}
						class="p-2 rounded-lg text-navy-400 hover:text-white hover:bg-navy-800 transition-colors"
						title="Düzenle"
					>
						<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
						</svg>
					</button>
					<button
						onclick={() => openDeleteDialog(row.id)}
						class="p-2 rounded-lg text-navy-400 hover:text-red-400 hover:bg-navy-800 transition-colors"
						title="Sil"
					>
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
<Modal
	bind:open={showModal}
	title={editingCategory ? 'Kategori Düzenle' : 'Yeni Kategori'}
	size="md"
	onClose={() => showModal = false}
>
	{#snippet children()}
		<form bind:this={saveForm} onsubmit={(e) => { e.preventDefault(); handleSave(); }} class="space-y-4">
			<input type="hidden" name="id" value={editingCategory?.id || ''} />
			<div>
				<label for="name" class="block text-sm font-medium text-navy-300 mb-1">Ad *</label>
				<input
					id="name"
					name="name"
					type="text"
					bind:value={formData.name}
					required
					maxlength="191"
					class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white placeholder-navy-500 focus:outline-none focus:border-gold-400 focus:ring-1 focus:ring-gold-400"
					placeholder="Kategori adı"
				/>
			</div>

			<div>
				<label for="slug" class="block text-sm font-medium text-navy-300 mb-1">Slug *</label>
				<input
					id="slug"
					name="slug"
					type="text"
					bind:value={formData.slug}
					required
					pattern="[a-z0-9-]+"
					class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white placeholder-navy-500 focus:outline-none focus:border-gold-400 focus:ring-1 focus:ring-gold-400"
					placeholder="kategori-slug"
				/>
				<p class="mt-1 text-xs text-navy-500">Sadece küçük harf, rakam ve tire kullanın</p>
			</div>

			<div>
				<label for="description" class="block text-sm font-medium text-navy-300 mb-1">Açıklama</label>
				<textarea
					id="description"
					name="description"
					bind:value={formData.description}
					rows="3"
					class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white placeholder-navy-500 focus:outline-none focus:border-gold-400 focus:ring-1 focus:ring-gold-400 resize-none"
					placeholder="Kategori açıklaması"
				></textarea>
			</div>

			<div class="grid grid-cols-2 gap-4">
				<div>
					<label for="icon_key" class="block text-sm font-medium text-navy-300 mb-1">İkon</label>
					<select
						id="icon_key"
						name="icon_key"
						bind:value={formData.icon_key}
						class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white focus:outline-none focus:border-gold-400 focus:ring-1 focus:ring-gold-400"
					>
						<option value="">Seçiniz</option>
						<option value="M4 6h16M4 10h16M4 14h16M4 18h16">Liste</option>
						<option value="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4">Kutu</option>
						<option value="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z">Kullanıcı</option>
						<option value="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6">Ev</option>
					</select>
				</div>

				<div>
					<label for="display_order" class="block text-sm font-medium text-navy-300 mb-1">Sıra</label>
					<input
						id="display_order"
						name="display_order"
						type="number"
						bind:value={formData.display_order}
						min="0"
						max="999"
						class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white focus:outline-none focus:border-gold-400 focus:ring-1 focus:ring-gold-400"
					/>
				</div>
			</div>

			<div>
				<label class="block text-sm font-medium text-navy-300 mb-2">Durum</label>
				<div class="flex gap-4">
					<label class="flex items-center gap-2 cursor-pointer">
						<input
							type="radio"
							name="status"
							value="ACTIVE"
							bind:group={formData.status}
							class="w-4 h-4 text-gold-500 bg-navy-950 border-navy-600 focus:ring-gold-500"
						/>
						<span class="text-sm text-white">Aktif</span>
					</label>
					<label class="flex items-center gap-2 cursor-pointer">
						<input
							type="radio"
							name="status"
							value="PASSIVE"
							bind:group={formData.status}
							class="w-4 h-4 text-gold-500 bg-navy-950 border-navy-600 focus:ring-gold-500"
						/>
						<span class="text-sm text-white">Pasif</span>
					</label>
				</div>
			</div>

			<div class="flex justify-end gap-3 pt-4">
				<Button variant="secondary" onclick={() => showModal = false} type="button">
					İptal
				</Button>
				<Button variant="primary" loading={saving} type="submit">
					{editingCategory ? 'Güncelle' : 'Kaydet'}
				</Button>
			</div>
		</form>
	{/snippet}
</Modal>

<!-- Delete Confirmation -->
<ConfirmDialog
	bind:open={showDeleteDialog}
	title="Kategori Sil"
	message="Bu kategoriyi silmek istediğinizden emin misiniz? Bu işlem geri alınamaz."
	confirmText="Sil"
	onConfirm={handleDelete}
	onCancel={() => showDeleteDialog = false}
/>
