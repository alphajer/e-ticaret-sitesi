<script lang="ts">
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
	let title = $state(data.product.title);
	let slug = $state(data.product.slug);

	function generateSlug() {
		slug = title
			.toLowerCase()
			.replace(/[^a-z0-9]+/g, '-')
			.replace(/^-+|-+$/g, '');
	}
</script>

<div class="space-y-6">
	<div class="flex items-center justify-between">
		<div>
			<h1 class="text-2xl font-bold text-white">Ürün Düzenle</h1>
			<p class="text-navy-400 mt-1">{data.product.title}</p>
		</div>
		<a class="text-gold-400 hover:text-gold-300" href="/admin/products">Geri</a>
	</div>

	<form method="POST" action="?/save" class="bg-navy-900 rounded-xl border border-navy-800 p-5 space-y-4">
		<div class="grid grid-cols-2 gap-4">
			<div>
				<label for="pe-title" class="block text-sm text-navy-300 mb-1">Başlık</label>
				<input id="pe-title" name="title" bind:value={title} oninput={generateSlug} required class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" />
			</div>
			<div>
				<label for="pe-slug" class="block text-sm text-navy-300 mb-1">Kısa Ad</label>
				<input id="pe-slug" name="slug" bind:value={slug} required class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" />
			</div>
		</div>
		<div>
			<label for="pe-short" class="block text-sm text-navy-300 mb-1">Kısa Açıklama</label>
			<input id="pe-short" name="short_description" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" value={data.product.short_description || ''} />
		</div>
		<div>
			<label for="pe-desc" class="block text-sm text-navy-300 mb-1">Açıklama</label>
			<textarea id="pe-desc" name="description" rows="4" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white resize-none">{data.product.description || ''}</textarea>
		</div>
		<div class="grid grid-cols-4 gap-4">
			<div>
				<label for="pe-price" class="block text-sm text-navy-300 mb-1">Temel Fiyat</label>
				<input id="pe-price" type="number" step="0.01" name="base_price" required class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" value={data.product.base_price} />
			</div>
			<div>
				<label for="pe-currency" class="block text-sm text-navy-300 mb-1">Para Birimi</label>
				<select id="pe-currency" name="currency_code" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white">
					<option value="TRY" selected={data.product.currency_code === 'TRY'}>TRY</option>
					<option value="USD" selected={data.product.currency_code === 'USD'}>USD</option>
					<option value="EUR" selected={data.product.currency_code === 'EUR'}>EUR</option>
				</select>
			</div>
			<div>
				<label for="pe-status" class="block text-sm text-navy-300 mb-1">Durum</label>
				<select id="pe-status" name="status" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white">
					<option value="DRAFT" selected={data.product.status === 'DRAFT'}>Taslak</option>
					<option value="ACTIVE" selected={data.product.status === 'ACTIVE'}>Aktif</option>
					<option value="ARCHIVED" selected={data.product.status === 'ARCHIVED'}>Arşiv</option>
				</select>
			</div>
			<div>
				<label for="pe-badge" class="block text-sm text-navy-300 mb-1">Etiket</label>
				<input id="pe-badge" name="badge_label" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" value={data.product.badge_label || ''} />
			</div>
		</div>
		<div>
			<label class="block text-sm text-navy-300 mb-2">Kategoriler</label>
			<div class="grid grid-cols-2 md:grid-cols-3 gap-2">
				{#each data.categories as c}
					<label class="flex items-center gap-2 text-sm text-white">
						<input type="checkbox" name="category_ids" value={c.id} checked={data.selectedIds.includes(c.id)} />
						{c.name}
					</label>
				{/each}
			</div>
		</div>
		<div class="flex items-center gap-4">
			<label class="flex items-center gap-2 text-sm text-white"><input type="checkbox" name="is_new" checked={Boolean(data.product.is_new)} /> Yeni</label>
			<label class="flex items-center gap-2 text-sm text-white"><input type="checkbox" name="is_featured_global" checked={Boolean(data.product.is_featured_global)} /> Öne Çıkan</label>
		</div>
		<div class="flex justify-end">
			<button class="px-4 py-2 bg-gold-500 text-black rounded-lg font-medium" type="submit">Ürünü Kaydet</button>
		</div>
	</form>
</div>




