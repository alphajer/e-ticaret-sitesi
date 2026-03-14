<script lang="ts">
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
	let title = $state('');
	let slug = $state('');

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
			<h1 class="text-2xl font-bold text-white">Yeni Ürün</h1>
			<p class="text-navy-400 mt-1">Ürün kaydı oluştur</p>
		</div>
		<a class="text-gold-400 hover:text-gold-300" href="/admin/products">Geri</a>
	</div>

	<form method="POST" action="?/create" enctype="multipart/form-data" class="bg-navy-900 rounded-xl border border-navy-800 p-5 space-y-4">
		<div class="grid grid-cols-2 gap-4">
			<div>
				<label for="pn-title" class="block text-sm text-navy-300 mb-1">Başlık</label>
				<input id="pn-title" name="title" bind:value={title} oninput={generateSlug} required class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" />
			</div>
			<div>
				<label for="pn-slug" class="block text-sm text-navy-300 mb-1">Kısa Ad</label>
				<input id="pn-slug" name="slug" bind:value={slug} required class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" />
			</div>
		</div>
		<div>
			<label for="pn-short" class="block text-sm text-navy-300 mb-1">Kısa Açıklama</label>
			<input id="pn-short" name="short_description" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" />
		</div>
		<div>
			<label for="pn-desc" class="block text-sm text-navy-300 mb-1">Açıklama</label>
			<textarea id="pn-desc" name="description" rows="4" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white resize-none"></textarea>
		</div>
		<div>
			<label for="pn-image" class="block text-sm text-navy-300 mb-1">Ürün Görseli</label>
			<input
				id="pn-image"
				name="image"
				type="file"
				accept="image/*"
				class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white file:mr-4 file:rounded-md file:border-0 file:bg-gold-500 file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-black"
			/>
		</div>
		<div class="grid grid-cols-4 gap-4">
			<div>
				<label for="pn-price" class="block text-sm text-navy-300 mb-1">Temel Fiyat</label>
				<input id="pn-price" type="number" step="0.01" name="base_price" required class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" />
			</div>
			<div>
				<label for="pn-currency" class="block text-sm text-navy-300 mb-1">Para Birimi</label>
				<select id="pn-currency" name="currency_code" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white">
					<option value="TRY">TRY</option>
					<option value="USD">USD</option>
					<option value="EUR">EUR</option>
				</select>
			</div>
			<div>
				<label for="pn-status" class="block text-sm text-navy-300 mb-1">Durum</label>
				<select id="pn-status" name="status" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white">
					<option value="DRAFT">Taslak</option>
					<option value="ACTIVE">Aktif</option>
					<option value="ARCHIVED">Arşiv</option>
				</select>
			</div>
			<div>
				<label for="pn-badge" class="block text-sm text-navy-300 mb-1">Etiket</label>
				<input id="pn-badge" name="badge_label" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" />
			</div>
		</div>
		<div>
			<label class="block text-sm text-navy-300 mb-2">Kategoriler</label>
			<div class="grid grid-cols-2 md:grid-cols-3 gap-2">
				{#each data.categories as c}
					<label class="flex items-center gap-2 text-sm text-white">
						<input type="checkbox" name="category_ids" value={c.id} />
						{c.name}
					</label>
				{/each}
			</div>
		</div>
		<div class="flex items-center gap-4">
			<label class="flex items-center gap-2 text-sm text-white"><input type="checkbox" name="is_new" /> Yeni</label>
			<label class="flex items-center gap-2 text-sm text-white"><input type="checkbox" name="is_featured_global" /> Öne Çıkan</label>
		</div>
		<div class="flex justify-end">
			<button class="px-4 py-2 bg-gold-500 text-black rounded-lg font-medium" type="submit">Ürün Oluştur</button>
		</div>
	</form>
</div>




