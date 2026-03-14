<script lang="ts">
	import DataTable from '$lib/components/DataTable.svelte';
	import Modal from '$lib/components/Modal.svelte';
	import FilterBar from '$lib/components/FilterBar.svelte';
	import Button from '$lib/components/Button.svelte';
	import Badge from '$lib/components/Badge.svelte';
	import ConfirmDialog from '$lib/components/ConfirmDialog.svelte';
	import type { PageData } from './$types';

	interface Product {
		id: string;
		slug: string;
		title: string;
		short_description: string | null;
		description: string | null;
		status: 'DRAFT' | 'ACTIVE' | 'ARCHIVED';
		base_price: number;
		currency_code: string;
		badge_label: string | null;
		is_new: number;
		is_featured_global: number;
		primary_image: string | null;
		primary_categories: string | null;
		variant_count: number;
		total_stock: number;
	}

	interface Category {
		id: string;
		name: string;
		slug: string;
	}

	let { data }: { data: PageData } = $props();
	let products = $derived(data.products as Product[]);
	let categories = $derived(data.categories as Category[]);
	let loading = $state(false);
	let searchQuery = $state('');
	let statusFilter = $state('');

	// Modal states
	let showProductModal = $state(false);
	let showVariantModal = $state(false);
	let showMediaModal = $state(false);
	let showDeleteDialog = $state(false);
	let editingProduct: Product | null = $state(null);
	let editingVariant: any = $state(null);
	let editingMedia: any = $state(null);
	let saving = $state(false);
	let deletingId = $state('');
	let selectedProductId = $state('');

	// Form data
	let productForm = $state({
		title: '',
		slug: '',
		short_description: '',
		description: '',
		base_price: 0,
		currency_code: 'TRY',
		badge_label: '',
		is_new: false,
		is_featured_global: false,
		status: 'DRAFT' as 'DRAFT' | 'ACTIVE' | 'ARCHIVED'
	});

	let variantForm = $state({
		sku: '',
		size: '',
		color: '',
		stock: 0,
		price_override: null as number | null,
		status: 'ACTIVE' as 'ACTIVE' | 'PASSIVE',
		is_default: false
	});

	let mediaForm = $state({
		media_type: 'MAIN' as 'MAIN' | 'HOVER' | 'GALLERY' | 'THUMB',
		url: '',
		alt_text: '',
		is_primary: false,
		display_order: 0
	});

	const columns = [
		{ key: 'image', label: '', width: '80px' },
		{ key: 'title', label: 'Ürün', sortable: true },
		{ key: 'base_price', label: 'Fiyat', sortable: true, width: '120px' },
		{ key: 'categories', label: 'Kategoriler', width: '150px' },
		{ key: 'variants', label: 'Varyant', width: '80px' },
		{ key: 'stock', label: 'Stok', width: '80px' },
		{ key: 'status', label: 'Durum', width: '100px' },
		{ key: 'actions', label: '', width: '180px' }
	];

	function filteredData() {
		let result = products;
		if (searchQuery) {
			const query = searchQuery.toLowerCase();
			result = result.filter(p =>
				p.title.toLowerCase().includes(query) ||
				p.slug.toLowerCase().includes(query)
			);
		}
		if (statusFilter) {
			result = result.filter(p => p.status === statusFilter);
		}
		return result;
	}

	function formatCurrency(amount: number, currency: string) {
		return new Intl.NumberFormat('tr-TR', { style: 'currency', currency }).format(amount);
	}

	// Product Modal
	function openAddProductModal() {
		editingProduct = null;
		productForm = {
			title: '',
			slug: '',
			short_description: '',
			description: '',
			base_price: 0,
			currency_code: 'TRY',
			badge_label: '',
			is_new: false,
			is_featured_global: false,
			status: 'DRAFT'
		};
		showProductModal = true;
	}

	function openEditProductModal(product: Product) {
		editingProduct = product;
		productForm = {
			title: product.title,
			slug: product.slug,
			short_description: product.short_description || '',
			description: product.description || '',
			base_price: product.base_price,
			currency_code: product.currency_code,
			badge_label: product.badge_label || '',
			is_new: Boolean(product.is_new),
			is_featured_global: Boolean(product.is_featured_global),
			status: product.status
		};
		showProductModal = true;
	}

	// Variant Modal
	function openVariantModal(productId: string, variant?: any) {
		selectedProductId = productId;
		editingVariant = variant || null;
		variantForm = variant ? {
			sku: variant.sku,
			size: variant.size || '',
			color: variant.color || '',
			stock: variant.stock,
			price_override: variant.price_override,
			status: variant.status,
			is_default: Boolean(variant.is_default)
		} : {
			sku: '',
			size: '',
			color: '',
			stock: 0,
			price_override: null,
			status: 'ACTIVE',
			is_default: false
		};
		showVariantModal = true;
	}

	// Media Modal
	function openMediaModal(productId: string, media?: any) {
		selectedProductId = productId;
		editingMedia = media || null;
		mediaForm = media ? {
			media_type: media.media_type,
			url: media.url,
			alt_text: media.alt_text || '',
			is_primary: Boolean(media.is_primary),
			display_order: media.display_order
		} : {
			media_type: 'MAIN',
			url: '',
			alt_text: '',
			is_primary: false,
			display_order: 0
		};
		showMediaModal = true;
	}

	function openDeleteDialog(id: string) {
		deletingId = id;
		showDeleteDialog = true;
	}

	// Handlers
	let productFormEl: HTMLFormElement;
	let variantFormEl: HTMLFormElement;
	let mediaFormEl: HTMLFormElement;

	async function handleSaveProduct() {
		saving = true;
		const formDataObj = new FormData(productFormEl);
		try {
			const response = await fetch('?/save', { method: 'POST', body: formDataObj });
			if (response.ok) {
				showProductModal = false;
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

	async function handleSaveVariant() {
		saving = true;
		const formDataObj = new FormData(variantFormEl);
		formDataObj.append('product_id', selectedProductId);
		try {
			const response = await fetch('?/saveVariant', { method: 'POST', body: formDataObj });
			if (response.ok) {
				showVariantModal = false;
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

	async function handleSaveMedia() {
		saving = true;
		const formDataObj = new FormData(mediaFormEl);
		formDataObj.append('product_id', selectedProductId);
		try {
			const response = await fetch('?/saveMedia', { method: 'POST', body: formDataObj });
			if (response.ok) {
				showMediaModal = false;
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
		if (!productForm.title) return;
		productForm.slug = productForm.title
			.toLowerCase()
			.replace(/[^a-z0-9ğüşöçİĞÜŞÖÇ]+/g, '-')
			.replace(/^-+|-+$/g, '');
	}
</script>

<div class="space-y-6">
	<!-- Header -->
	<div class="flex items-center justify-between">
		<div>
			<h1 class="text-2xl font-bold text-white">Ürünler</h1>
			<p class="text-navy-400 mt-1">Ürünleri yönetin</p>
		</div>
	</div>

	<!-- Filter Bar -->
	<FilterBar
		onSearch={(q) => searchQuery = q}
		searchPlaceholder="Ürün ara..."
	>
		<select
			bind:value={statusFilter}
			class="px-4 py-2 bg-navy-900 border border-navy-700 rounded-lg text-white focus:outline-none focus:border-gold-400"
		>
			<option value="">Tüm Durumlar</option>
			<option value="DRAFT">Taslak</option>
			<option value="ACTIVE">Aktif</option>
			<option value="ARCHIVED">Arşiv</option>
		</select>

		{#snippet actions()}
			<a href="/admin/products/new">
				<Button>
				<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
				</svg>
				Yeni Ürün
				</Button>
			</a>
		{/snippet}
	</FilterBar>

	<!-- Data Table -->
	<DataTable {columns} data={filteredData()} {loading} emptyMessage="Ürün bulunamadı">
		{#snippet children({ row })}
			<td class="px-6 py-4 whitespace-nowrap">
				{#if row.primary_image}
					<img src={row.primary_image} alt={row.title} class="w-12 h-12 object-cover rounded-lg" />
				{:else}
					<div class="w-12 h-12 bg-navy-800 rounded-lg flex items-center justify-center">
						<svg class="w-6 h-6 text-navy-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
						</svg>
					</div>
				{/if}
			</td>
			<td class="px-6 py-4">
				<div class="flex flex-col">
					<span class="text-sm font-medium text-white">{row.title}</span>
					<span class="text-xs text-navy-500">{row.slug}</span>
					<div class="flex gap-1 mt-1">
						{#if row.is_new}
							<span class="px-1.5 py-0.5 text-[10px] bg-blue-500/20 text-blue-400 rounded">Yeni</span>
						{/if}
						{#if row.is_featured_global}
							<span class="px-1.5 py-0.5 text-[10px] bg-gold-500/20 text-gold-400 rounded">Öne Çıkan</span>
						{/if}
					</div>
				</div>
			</td>
			<td class="px-6 py-4 whitespace-nowrap text-sm text-white font-medium">
				{formatCurrency(row.base_price, row.currency_code)}
			</td>
			<td class="px-6 py-4 whitespace-nowrap text-sm text-navy-400">
				{row.primary_categories || '-'}
			</td>
			<td class="px-6 py-4 whitespace-nowrap text-sm text-navy-400">
				{row.variant_count}
			</td>
			<td class="px-6 py-4 whitespace-nowrap text-sm">
				<span class={row.total_stock > 0 ? 'text-green-400' : 'text-red-400'}>
					{row.total_stock || 0}
				</span>
			</td>
			<td class="px-6 py-4 whitespace-nowrap">
				{#if row.status === 'ACTIVE'}
					<Badge variant="success">Aktif</Badge>
				{:else if row.status === 'DRAFT'}
					<Badge variant="warning">Taslak</Badge>
				{:else}
					<Badge variant="neutral">Arşiv</Badge>
				{/if}
			</td>
			<td class="px-6 py-4 whitespace-nowrap text-right">
				<div class="flex items-center justify-end gap-1">
					<button onclick={() => openVariantModal(row.id)} class="p-1.5 rounded-lg text-navy-400 hover:text-white hover:bg-navy-800" title="Varyantlar">
						<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
						</svg>
					</button>
					<button onclick={() => openMediaModal(row.id)} class="p-1.5 rounded-lg text-navy-400 hover:text-white hover:bg-navy-800" title="Medyalar">
						<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
						</svg>
					</button>
					<a href={'/admin/products/' + row.id} class="p-1.5 rounded-lg text-navy-400 hover:text-white hover:bg-navy-800" title="Düzenle">
						<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
						</svg>
					</a>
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

<!-- Product Modal -->
<Modal bind:open={showProductModal} title={editingProduct ? 'Ürün Düzenle' : 'Yeni Ürün'} size="lg" onClose={() => showProductModal = false}>
	{#snippet children()}
		<form bind:this={productFormEl} onsubmit={(e) => { e.preventDefault(); handleSaveProduct(); }} class="space-y-4">
			<input type="hidden" name="id" value={editingProduct?.id || ''} />

			<div class="grid grid-cols-2 gap-4">
				<div>
					<label class="block text-sm font-medium text-navy-300 mb-1">Ürün Adı *</label>
					<input name="title" type="text" bind:value={productForm.title} oninput={generateSlug} required class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" placeholder="Ürün adı" />
				</div>
				<div>
					<label class="block text-sm font-medium text-navy-300 mb-1">Slug *</label>
					<input name="slug" type="text" bind:value={productForm.slug} required class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" />
				</div>
			</div>

			<div>
				<label class="block text-sm font-medium text-navy-300 mb-1">Kısa Açıklama</label>
				<input name="short_description" type="text" bind:value={productForm.short_description} class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" placeholder="Kısa açıklama" />
			</div>

			<div>
				<label class="block text-sm font-medium text-navy-300 mb-1">Açıklama</label>
				<textarea name="description" rows="4" bind:value={productForm.description} class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white resize-none" placeholder="Ürün açıklaması"></textarea>
			</div>

			<div class="grid grid-cols-3 gap-4">
				<div>
					<label class="block text-sm font-medium text-navy-300 mb-1">Fiyat *</label>
					<input name="base_price" type="number" step="0.01" bind:value={productForm.base_price} required class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" />
				</div>
				<div>
					<label class="block text-sm font-medium text-navy-300 mb-1">Para Birimi</label>
					<select name="currency_code" bind:value={productForm.currency_code} class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white">
						<option value="TRY">TRY</option>
						<option value="USD">USD</option>
						<option value="EUR">EUR</option>
					</select>
				</div>
				<div>
					<label class="block text-sm font-medium text-navy-300 mb-1">Etiket</label>
					<input name="badge_label" type="text" bind:value={productForm.badge_label} class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" placeholder="Satış, Yeni vb." />
				</div>
			</div>

			<div class="flex gap-6">
				<label class="flex items-center gap-2 cursor-pointer">
					<input type="checkbox" name="is_new" bind:checked={productForm.is_new} class="w-4 h-4 rounded bg-navy-950 border-navy-600 text-gold-500" />
					<span class="text-sm text-white">Yeni Ürün</span>
				</label>
				<label class="flex items-center gap-2 cursor-pointer">
					<input type="checkbox" name="is_featured_global" bind:checked={productForm.is_featured_global} class="w-4 h-4 rounded bg-navy-950 border-navy-600 text-gold-500" />
					<span class="text-sm text-white">Öne Çıkan</span>
				</label>
			</div>

			<div>
				<label class="block text-sm font-medium text-navy-300 mb-2">Durum</label>
				<div class="flex gap-4">
					<label class="flex items-center gap-2">
						<input type="radio" name="status" value="DRAFT" bind:group={productForm.status} class="text-gold-500" />
						<span class="text-sm text-white">Taslak</span>
					</label>
					<label class="flex items-center gap-2">
						<input type="radio" name="status" value="ACTIVE" bind:group={productForm.status} class="text-gold-500" />
						<span class="text-sm text-white">Aktif</span>
					</label>
					<label class="flex items-center gap-2">
						<input type="radio" name="status" value="ARCHIVED" bind:group={productForm.status} class="text-gold-500" />
						<span class="text-sm text-white">Arşiv</span>
					</label>
				</div>
			</div>

			<div class="flex justify-end gap-3 pt-4">
				<Button variant="secondary" onclick={() => showProductModal = false} type="button">İptal</Button>
				<Button variant="primary" loading={saving} type="submit">{editingProduct ? 'Güncelle' : 'Kaydet'}</Button>
			</div>
		</form>
	{/snippet}
</Modal>

<!-- Variant Modal -->
<Modal bind:open={showVariantModal} title={editingVariant ? 'Varyant Düzenle' : 'Yeni Varyant'} size="md" onClose={() => showVariantModal = false}>
	{#snippet children()}
		<form bind:this={variantFormEl} onsubmit={(e) => { e.preventDefault(); handleSaveVariant(); }} class="space-y-4">
			<input type="hidden" name="id" value={editingVariant?.id || ''} />

			<div>
				<label class="block text-sm font-medium text-navy-300 mb-1">SKU *</label>
				<input name="sku" type="text" bind:value={variantForm.sku} required class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" placeholder="SKU-001" />
			</div>

			<div class="grid grid-cols-2 gap-4">
				<div>
					<label class="block text-sm font-medium text-navy-300 mb-1">Beden</label>
					<input name="size" type="text" bind:value={variantForm.size} class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" placeholder="S, M, L" />
				</div>
				<div>
					<label class="block text-sm font-medium text-navy-300 mb-1">Renk</label>
					<input name="color" type="text" bind:value={variantForm.color} class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" placeholder="Siyah, Beyaz" />
				</div>
			</div>

			<div class="grid grid-cols-2 gap-4">
				<div>
					<label class="block text-sm font-medium text-navy-300 mb-1">Stok</label>
					<input name="stock" type="number" bind:value={variantForm.stock} class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" />
				</div>
				<div>
					<label class="block text-sm font-medium text-navy-300 mb-1">Fiyat Farkı</label>
					<input name="price_override" type="number" step="0.01" bind:value={variantForm.price_override} class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" placeholder="Opsiyonel" />
				</div>
			</div>

			<div class="flex gap-6">
				<label class="flex items-center gap-2">
					<input type="radio" name="status" value="ACTIVE" bind:group={variantForm.status} class="text-gold-500" />
					<span class="text-sm text-white">Aktif</span>
				</label>
				<label class="flex items-center gap-2">
					<input type="radio" name="status" value="PASSIVE" bind:group={variantForm.status} class="text-gold-500" />
					<span class="text-sm text-white">Pasif</span>
				</label>
				<label class="flex items-center gap-2">
					<input type="checkbox" name="is_default" bind:checked={variantForm.is_default} class="w-4 h-4 rounded bg-navy-950 border-navy-600 text-gold-500" />
					<span class="text-sm text-white">Varsayılan</span>
				</label>
			</div>

			<div class="flex justify-end gap-3 pt-4">
				<Button variant="secondary" onclick={() => showVariantModal = false} type="button">İptal</Button>
				<Button variant="primary" loading={saving} type="submit">{editingVariant ? 'Güncelle' : 'Kaydet'}</Button>
			</div>
		</form>
	{/snippet}
</Modal>

<!-- Media Modal -->
<Modal bind:open={showMediaModal} title={editingMedia ? 'Medya Düzenle' : 'Yeni Medya'} size="md" onClose={() => showMediaModal = false}>
	{#snippet children()}
		<form bind:this={mediaFormEl} onsubmit={(e) => { e.preventDefault(); handleSaveMedia(); }} class="space-y-4">
			<input type="hidden" name="id" value={editingMedia?.id || ''} />

			<div>
				<label class="block text-sm font-medium text-navy-300 mb-1">Medya Tipi</label>
				<select name="media_type" bind:value={mediaForm.media_type} class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white">
					<option value="MAIN">Ana Görsel</option>
					<option value="HOVER">Hover Görsel</option>
					<option value="GALLERY">Galeri</option>
					<option value="THUMB">Thumbnail</option>
				</select>
			</div>

			<div>
				<label class="block text-sm font-medium text-navy-300 mb-1">URL *</label>
				<input name="url" type="text" bind:value={mediaForm.url} required class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" placeholder="https://..." />
			</div>

			<div>
				<label class="block text-sm font-medium text-navy-300 mb-1">Alt Text</label>
				<input name="alt_text" type="text" bind:value={mediaForm.alt_text} class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" />
			</div>

			<div class="grid grid-cols-2 gap-4">
				<label class="flex items-center gap-2">
					<input type="checkbox" name="is_primary" bind:checked={mediaForm.is_primary} class="w-4 h-4 rounded bg-navy-950 border-navy-600 text-gold-500" />
					<span class="text-sm text-white">Primary</span>
				</label>
				<div>
					<label class="block text-sm font-medium text-navy-300 mb-1">Sıra</label>
					<input name="display_order" type="number" bind:value={mediaForm.display_order} class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" />
				</div>
			</div>

			<div class="flex justify-end gap-3 pt-4">
				<Button variant="secondary" onclick={() => showMediaModal = false} type="button">İptal</Button>
				<Button variant="primary" loading={saving} type="submit">{editingMedia ? 'Güncelle' : 'Kaydet'}</Button>
			</div>
		</form>
	{/snippet}
</Modal>

<!-- Delete Confirmation -->
<ConfirmDialog
	bind:open={showDeleteDialog}
	title="Ürün Sil"
	message="Bu ürünü silmek istediğinizden emin misiniz?"
	confirmText="Sil"
	onConfirm={handleDelete}
	onCancel={() => showDeleteDialog = false}
/>
