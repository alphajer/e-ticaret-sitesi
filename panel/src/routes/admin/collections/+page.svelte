<script lang="ts">
	import DataTable from '$lib/components/DataTable.svelte';
	import FilterBar from '$lib/components/FilterBar.svelte';
	import Badge from '$lib/components/Badge.svelte';
	import Modal from '$lib/components/Modal.svelte';
	import Button from '$lib/components/Button.svelte';
	import ConfirmDialog from '$lib/components/ConfirmDialog.svelte';
	import type { PageData } from './$types';

	interface Collection {
		id: string;
		slug: string;
		title: string;
		subtitle: string | null;
		description: string | null;
		hero_text: string | null;
		accent: string | null;
		status: 'DRAFT' | 'ACTIVE' | 'ARCHIVED';
		start_at: string | null;
		end_at: string | null;
		cover_image: string | null;
		created_at: string;
	}

	let { data }: { data: PageData } = $props();
	let collections = $derived(data.collections as Collection[]);
	let loading = $state(false);
	let searchQuery = $state('');
	let statusFilter = $state('');

	let showModal = $state(false);
	let showDeleteDialog = $state(false);
	let editingCollection: Collection | null = $state(null);
	let saving = $state(false);
	let deletingId = $state('');

	let formData = $state({
		title: '',
		slug: '',
		subtitle: '',
		description: '',
		hero_text: '',
		accent: '',
		status: 'DRAFT' as 'DRAFT' | 'ACTIVE' | 'ARCHIVED',
		start_at: '',
		end_at: ''
	});

	const columns = [
		{ key: 'cover', label: '', width: '80px' },
		{ key: 'title', label: 'Koleksiyon', sortable: true },
		{ key: 'accent', label: 'Akcent', width: '100px' },
		{ key: 'products', label: 'Ürün', width: '80px' },
		{ key: 'status', label: 'Durum', width: '100px' },
		{ key: 'date', label: 'Tarih', width: '140px' },
		{ key: 'actions', label: '', width: '120px' }
	];

	function filteredData() {
		let result = collections;
		if (searchQuery) {
			const query = searchQuery.toLowerCase();
			result = result.filter(c =>
				c.title.toLowerCase().includes(query) ||
				c.slug.toLowerCase().includes(query)
			);
		}
		if (statusFilter) {
			result = result.filter(c => c.status === statusFilter);
		}
		return result;
	}

	function formatDateRange(start: string | null, end: string | null) {
		if (!start && !end) return '-';
		const opts: Intl.DateTimeFormatOptions = { day: '2-digit', month: '2-digit', year: 'numeric' };
		const s = start ? new Date(start).toLocaleDateString('tr-TR', opts) : '';
		const e = end ? new Date(end).toLocaleDateString('tr-TR', opts) : '';
		return `${s} - ${e}`;
	}

	function openAddModal() {
		editingCollection = null;
		formData = {
			title: '',
			slug: '',
			subtitle: '',
			description: '',
			hero_text: '',
			accent: '',
			status: 'DRAFT',
			start_at: '',
			end_at: ''
		};
		showModal = true;
	}

	function openEditModal(collection: Collection) {
		editingCollection = collection;
		formData = {
			title: collection.title,
			slug: collection.slug,
			subtitle: collection.subtitle || '',
			description: collection.description || '',
			hero_text: collection.hero_text || '',
			accent: collection.accent || '',
			status: collection.status,
			start_at: collection.start_at ? collection.start_at.slice(0, 16) : '',
			end_at: collection.end_at ? collection.end_at.slice(0, 16) : ''
		};
		showModal = true;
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

	function generateSlug() {
		if (!formData.title) return;
		formData.slug = formData.title.toLowerCase().replace(/[^a-z0-9ğüşöçİĞÜŞÖÇ]+/g, '-').replace(/^-+|-+$/g, '');
	}
</script>

<div class="space-y-6">
	<div class="flex items-center justify-between">
		<div>
			<h1 class="text-2xl font-bold text-white">Koleksiyonlar</h1>
			<p class="text-navy-400 mt-1">Koleksiyonları yönetin</p>
		</div>
	</div>

	<FilterBar onSearch={(q) => searchQuery = q} searchPlaceholder="Koleksiyon ara...">
		<select bind:value={statusFilter} class="px-4 py-2 bg-navy-900 border border-navy-700 rounded-lg text-white">
			<option value="">Tüm Durumlar</option>
			<option value="DRAFT">Taslak</option>
			<option value="ACTIVE">Aktif</option>
			<option value="ARCHIVED">Arşiv</option>
		</select>
		{#snippet actions()}
			<Button onclick={openAddModal}>
				<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
				</svg>
				Yeni Koleksiyon
			</Button>
		{/snippet}
	</FilterBar>

	<DataTable {columns} data={filteredData()} {loading} emptyMessage="Koleksiyon bulunamadı">
		{#snippet children({ row })}
			<td class="px-6 py-4 whitespace-nowrap">
				{#if row.cover_image}
					<img src={row.cover_image} alt={row.title} class="w-12 h-12 object-cover rounded-lg border border-navy-700" />
				{:else}
					<div class="w-12 h-12 bg-navy-800 rounded-lg flex items-center justify-center">
						<svg class="w-6 h-6 text-navy-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
						</svg>
					</div>
				{/if}
			</td>
			<td class="px-6 py-4">
				<div class="flex flex-col">
					<span class="text-sm font-medium text-white">{row.title}</span>
					<span class="text-xs text-navy-500">{row.slug}</span>
				</div>
			</td>
			<td class="px-6 py-4">
				{#if row.accent === 'gold'}
					<span class="px-2 py-1 text-xs bg-yellow-500/20 text-yellow-400 rounded-full">Altın</span>
				{:else if row.accent === 'bronze'}
					<span class="px-2 py-1 text-xs bg-orange-500/20 text-orange-400 rounded-full">Bronz</span>
				{:else}
					<span class="text-navy-500">-</span>
				{/if}
			</td>
			<td class="px-6 py-4">
				{#if row.status === 'ACTIVE'}
					<Badge variant="success">Aktif</Badge>
				{:else if row.status === 'DRAFT'}
					<Badge variant="warning">Taslak</Badge>
				{:else}
					<Badge variant="neutral">Arşiv</Badge>
				{/if}
			</td>
			<td class="px-6 py-4 text-sm text-navy-400">{formatDateRange(row.start_at, row.end_at)}</td>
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
<Modal bind:open={showModal} title={editingCollection ? 'Koleksiyon Düzenle' : 'Yeni Koleksiyon'} size="lg" onClose={() => showModal = false}>
	{#snippet children()}
		<form bind:this={formEl} enctype="multipart/form-data" onsubmit={(e) => { e.preventDefault(); handleSave(); }} class="space-y-4">
			<input type="hidden" name="id" value={editingCollection?.id || ''} />
			<div class="grid grid-cols-2 gap-4">
				<div>
					<label class="block text-sm font-medium text-navy-300 mb-1">Başlık *</label>
					<input name="title" type="text" bind:value={formData.title} oninput={generateSlug} required class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" />
				</div>
				<div>
					<label class="block text-sm font-medium text-navy-300 mb-1">Slug *</label>
					<input name="slug" type="text" bind:value={formData.slug} required class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" />
				</div>
			</div>
			<div>
				<label class="block text-sm font-medium text-navy-300 mb-1">Alt Başlık</label>
				<input name="subtitle" type="text" bind:value={formData.subtitle} class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" />
			</div>
			<div>
				<label class="block text-sm font-medium text-navy-300 mb-1">Açıklama</label>
				<textarea name="description" rows="2" bind:value={formData.description} class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white resize-none"></textarea>
			</div>
			<div>
				<label class="block text-sm font-medium text-navy-300 mb-1">Hero Metni</label>
				<textarea name="hero_text" rows="2" bind:value={formData.hero_text} class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white resize-none"></textarea>
			</div>
			<div>
				<label class="block text-sm font-medium text-navy-300 mb-1">Kapak Görseli</label>
				<input
					name="cover_image"
					type="file"
					accept="image/*"
					class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white file:mr-4 file:rounded-md file:border-0 file:bg-gold-500 file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-black"
				/>
				<p class="text-xs text-navy-500 mt-1">Seçmezseniz mevcut görsel korunur.</p>
			</div>
			<div class="grid grid-cols-2 gap-4">
				<div>
					<label class="block text-sm font-medium text-navy-300 mb-1">Akcent</label>
					<select name="accent" bind:value={formData.accent} class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white">
						<option value="">Seçiniz</option>
						<option value="gold">Altın</option>
						<option value="bronze">Bronz</option>
					</select>
				</div>
				<div>
					<label class="block text-sm font-medium text-navy-300 mb-1">Durum</label>
					<select name="status" bind:value={formData.status} class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white">
						<option value="DRAFT">Taslak</option>
						<option value="ACTIVE">Aktif</option>
						<option value="ARCHIVED">Arşiv</option>
					</select>
				</div>
			</div>
			<div class="grid grid-cols-2 gap-4">
				<div>
					<label class="block text-sm font-medium text-navy-300 mb-1">Başlangıç</label>
					<input name="start_at" type="datetime-local" bind:value={formData.start_at} class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" />
				</div>
				<div>
					<label class="block text-sm font-medium text-navy-300 mb-1">Bitiş</label>
					<input name="end_at" type="datetime-local" bind:value={formData.end_at} class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" />
				</div>
			</div>
			<div class="flex justify-end gap-3 pt-4">
				<Button variant="secondary" onclick={() => showModal = false} type="button">İptal</Button>
				<Button variant="primary" loading={saving} type="submit">{editingCollection ? 'Güncelle' : 'Kaydet'}</Button>
			</div>
		</form>
	{/snippet}
</Modal>

<ConfirmDialog bind:open={showDeleteDialog} title="Koleksiyon Sil" message="Bu koleksiyonu silmek istediğinizden emin misiniz?" confirmText="Sil" onConfirm={handleDelete} onCancel={() => showDeleteDialog = false} />
