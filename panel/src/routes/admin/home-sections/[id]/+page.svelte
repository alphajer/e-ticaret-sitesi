<script lang="ts">
	import type { PageData } from './$types';
	import Button from '$lib/components/Button.svelte';
	import ConfirmDialog from '$lib/components/ConfirmDialog.svelte';
	import Modal from '$lib/components/Modal.svelte';

	let { data }: { data: PageData } = $props();
	let showModal = $state(false);
	let showDelete = $state(false);
	let editing: any = $state(null);
	let deletingId = $state('');
	let formEl: HTMLFormElement;

	function openAdd() {
		editing = null;
		showModal = true;
	}
	function openEdit(row: any) {
		editing = row;
		showModal = true;
	}
	function openDelete(id: string) {
		deletingId = id;
		showDelete = true;
	}
	async function remove() {
		const body = new FormData();
		body.append('id', deletingId);
		const res = await fetch('?/deleteItem', { method: 'POST', body });
		if (res.ok) window.location.reload();
	}
</script>

<div class="space-y-6">
	<div class="flex items-center justify-between">
		<div>
			<h1 class="text-2xl font-bold text-white">{data.section.section_key}</h1>
			<p class="text-navy-400 mt-1">{data.section.section_type}</p>
		</div>
		<a class="text-gold-400 hover:text-gold-300" href="/admin/home-sections">Geri</a>
	</div>

	<form method="POST" action="?/saveSection" class="bg-navy-900 rounded-xl border border-navy-800 p-5 space-y-4">
		<div class="grid grid-cols-2 gap-4">
			<div>
				<label for="hsd-title" class="block text-sm text-navy-300 mb-1">Başlık</label>
				<input id="hsd-title" name="title" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" value={data.section.title || ''} />
			</div>
			<div>
				<label for="hsd-subtitle" class="block text-sm text-navy-300 mb-1">Alt Başlık</label>
				<input id="hsd-subtitle" name="subtitle" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" value={data.section.subtitle || ''} />
			</div>
		</div>
		<div class="grid grid-cols-4 gap-4">
			<div>
				<label for="hsd-order" class="block text-sm text-navy-300 mb-1">Sipariş</label>
				<input id="hsd-order" type="number" name="display_order" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" value={data.section.display_order} />
			</div>
			<div>
				<label for="hsd-status" class="block text-sm text-navy-300 mb-1">Durum</label>
				<select id="hsd-status" name="status" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white">
					<option value="ACTIVE" selected={data.section.status === 'ACTIVE'}>Aktif</option>
					<option value="PASSIVE" selected={data.section.status === 'PASSIVE'}>Pasif</option>
				</select>
			</div>
			<div>
				<label for="hsd-start" class="block text-sm text-navy-300 mb-1">Başlangıç</label>
				<input id="hsd-start" type="datetime-local" name="starts_at" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" value={data.section.starts_at ? data.section.starts_at.slice(0, 16) : ''} />
			</div>
			<div>
				<label for="hsd-end" class="block text-sm text-navy-300 mb-1">Bitiş</label>
				<input id="hsd-end" type="datetime-local" name="ends_at" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" value={data.section.ends_at ? data.section.ends_at.slice(0, 16) : ''} />
			</div>
		</div>
		<div>
			<label for="hsd-config" class="block text-sm text-navy-300 mb-1">Ayar JSON</label>
			<textarea id="hsd-config" name="config_json" rows="4" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white resize-none">{data.section.config_json || '{}'}</textarea>
		</div>
		<div class="flex justify-end">
			<Button type="submit">Bölümü Kaydet</Button>
		</div>
	</form>

	<div class="bg-navy-900 rounded-xl border border-navy-800 p-5 space-y-4">
		<div class="flex items-center justify-between">
			<h2 class="text-lg font-semibold text-white">Öğeler</h2>
			<Button onclick={openAdd}>Öğe Ekle</Button>
		</div>
		<div class="overflow-x-auto">
			<table class="w-full">
				<thead class="bg-navy-800/50">
					<tr>
						<th class="px-4 py-2 text-left text-xs text-navy-300">Sipariş</th>
						<th class="px-4 py-2 text-left text-xs text-navy-300">Tür</th>
						<th class="px-4 py-2 text-left text-xs text-navy-300">Başlık</th>
						<th class="px-4 py-2 text-left text-xs text-navy-300">Durum</th>
						<th class="px-4 py-2 text-right text-xs text-navy-300">İşlemler</th>
					</tr>
				</thead>
				<tbody class="divide-y divide-navy-800">
					{#each data.items as row}
						<tr>
							<td class="px-4 py-3 text-sm text-white">{row.display_order}</td>
							<td class="px-4 py-3 text-sm text-navy-300">{row.item_type}</td>
							<td class="px-4 py-3 text-sm text-white">{row.title || '-'}</td>
							<td class="px-4 py-3 text-sm text-navy-300">{row.status}</td>
							<td class="px-4 py-3 text-right">
								<div class="flex items-center justify-end gap-1">
									<button class="p-1.5 rounded-lg text-navy-400 hover:text-white hover:bg-navy-800" onclick={() => openEdit(row)}>Düzenle</button>
									<button class="p-1.5 rounded-lg text-navy-400 hover:text-red-400 hover:bg-navy-800" onclick={() => openDelete(row.id)}>Sil</button>
								</div>
							</td>
						</tr>
					{:else}
						<tr><td colspan="5" class="px-4 py-6 text-center text-navy-400">Öğe yok</td></tr>
					{/each}
				</tbody>
			</table>
		</div>
	</div>
</div>

<Modal bind:open={showModal} title={editing ? 'Öğe Düzenle' : 'Yeni Öğe'} size="xl" onClose={() => (showModal = false)}>
	{#snippet children()}
		<form bind:this={formEl} method="POST" action="?/saveItem" class="space-y-4">
			<input type="hidden" name="id" value={editing?.id || ''} />
			<div class="grid grid-cols-3 gap-4">
				<div>
					<label for="hi-type" class="block text-sm text-navy-300 mb-1">Tür</label>
					<select id="hi-type" name="item_type" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white">
						<option value="SLIDE" selected={editing?.item_type === 'SLIDE'}>Slayt</option>
						<option value="LINK" selected={editing?.item_type === 'LINK'}>Bağlantı</option>
						<option value="PRODUCT" selected={editing?.item_type === 'PRODUCT'}>Ürün</option>
						<option value="COLLECTION" selected={editing?.item_type === 'COLLECTION'}>Koleksiyon</option>
						<option value="CATEGORY" selected={editing?.item_type === 'CATEGORY'}>Kategori</option>
						<option value="BANNER" selected={editing?.item_type === 'BANNER'}>Afiş</option>
					</select>
				</div>
				<div>
					<label for="hi-status" class="block text-sm text-navy-300 mb-1">Durum</label>
					<select id="hi-status" name="status" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white">
						<option value="ACTIVE" selected={editing?.status === 'ACTIVE'}>Aktif</option>
						<option value="PASSIVE" selected={editing?.status === 'PASSIVE'}>Pasif</option>
					</select>
				</div>
				<div>
					<label for="hi-order" class="block text-sm text-navy-300 mb-1">Sipariş</label>
					<input id="hi-order" type="number" name="display_order" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" value={editing?.display_order || 0} />
				</div>
			</div>
			<div class="grid grid-cols-3 gap-4">
				<div>
					<label for="hi-product" class="block text-sm text-navy-300 mb-1">Ürün Ref</label>
					<select id="hi-product" name="ref_product_id" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white">
						<option value="">-</option>
						{#each data.products as p}
							<option value={p.id} selected={editing?.ref_product_id === p.id}>{p.title}</option>
						{/each}
					</select>
				</div>
				<div>
					<label for="hi-collection" class="block text-sm text-navy-300 mb-1">Koleksiyon Ref</label>
					<select id="hi-collection" name="ref_collection_id" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white">
						<option value="">-</option>
						{#each data.collections as c}
							<option value={c.id} selected={editing?.ref_collection_id === c.id}>{c.title}</option>
						{/each}
					</select>
				</div>
				<div>
					<label for="hi-category" class="block text-sm text-navy-300 mb-1">Kategori Referansı</label>
					<select id="hi-category" name="ref_category_id" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white">
						<option value="">-</option>
						{#each data.categories as c}
							<option value={c.id} selected={editing?.ref_category_id === c.id}>{c.name}</option>
						{/each}
					</select>
				</div>
			</div>
			<div class="grid grid-cols-2 gap-4">
				<div>
					<label for="hi-title" class="block text-sm text-navy-300 mb-1">Başlık</label>
					<input id="hi-title" name="title" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" value={editing?.title || ''} />
				</div>
				<div>
					<label for="hi-subtitle" class="block text-sm text-navy-300 mb-1">Alt Başlık</label>
					<input id="hi-subtitle" name="subtitle" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" value={editing?.subtitle || ''} />
				</div>
			</div>
			<div>
				<label for="hi-desc" class="block text-sm text-navy-300 mb-1">Açıklama</label>
				<textarea id="hi-desc" name="description" rows="2" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white resize-none">{editing?.description || ''}</textarea>
			</div>
			<div class="grid grid-cols-2 gap-4">
				<div>
					<label for="hi-image" class="block text-sm text-navy-300 mb-1">Görsel URL</label>
					<input id="hi-image" name="image_url" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" value={editing?.image_url || ''} />
				</div>
				<div>
					<label for="hi-badge" class="block text-sm text-navy-300 mb-1">Etiket</label>
					<input id="hi-badge" name="badge_label" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" value={editing?.badge_label || ''} />
				</div>
			</div>
			<div class="grid grid-cols-2 gap-4">
				<div>
					<label for="hi-cta-label" class="block text-sm text-navy-300 mb-1">CTA Metni</label>
					<input id="hi-cta-label" name="cta_label" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" value={editing?.cta_label || ''} />
				</div>
				<div>
					<label for="hi-cta-url" class="block text-sm text-navy-300 mb-1">CTA URL</label>
					<input id="hi-cta-url" name="cta_url" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" value={editing?.cta_url || ''} />
				</div>
			</div>
			<div>
				<label for="hi-config" class="block text-sm text-navy-300 mb-1">Ayar JSON</label>
				<textarea id="hi-config" name="config_json" rows="3" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white resize-none">{editing?.config_json || '{}'}</textarea>
			</div>
			<div class="flex justify-end gap-2">
				<Button variant="secondary" type="button" onclick={() => (showModal = false)}>İptal</Button>
				<Button type="submit">Öğeyi Kaydet</Button>
			</div>
		</form>
	{/snippet}
</Modal>

<ConfirmDialog bind:open={showDelete} title="Öğeyi Sil" message="Bu işlem geri alınamaz." onConfirm={remove} onCancel={() => (showDelete = false)} />



