<script lang="ts">
	import type { PageData } from './$types';
	import DataTable from '$lib/components/DataTable.svelte';
	import FilterBar from '$lib/components/FilterBar.svelte';
	import Button from '$lib/components/Button.svelte';
	import Modal from '$lib/components/Modal.svelte';
	import Badge from '$lib/components/Badge.svelte';
	import ConfirmDialog from '$lib/components/ConfirmDialog.svelte';

	let { data }: { data: PageData } = $props();
	const sections = data.sections as any[];
	let search = $state('');
	let showModal = $state(false);
	let showDelete = $state(false);
	let editing: any = $state(null);
	let deletingId = $state('');
	let saving = $state(false);
	let formEl: HTMLFormElement;

	const columns = [
		{ key: 'display_order', label: 'Sipariş', sortable: true, width: '90px' },
		{ key: 'section_key', label: 'Bölüm Anahtarı', sortable: true },
		{ key: 'section_type', label: 'Tür', width: '160px' },
		{ key: 'title', label: 'Başlık' },
		{ key: 'status', label: 'Durum', width: '100px' },
		{ key: 'actions', label: '', width: '120px' }
	];

	function filtered() {
		if (!search) return sections;
		const q = search.toLowerCase();
		return sections.filter((s: any) =>
			String(s.section_key).toLowerCase().includes(q) ||
			String(s.title || '').toLowerCase().includes(q)
		);
	}

	function openAdd() {
		editing = null;
		showModal = true;
	}
	function openEdit(item: any) {
		editing = item;
		showModal = true;
	}
	function openDelete(id: string) {
		deletingId = id;
		showDelete = true;
	}

	async function save() {
		saving = true;
		const body = new FormData(formEl);
		const res = await fetch('?/save', { method: 'POST', body });
		saving = false;
		if (res.ok) window.location.reload();
	}
	async function remove() {
		const body = new FormData();
		body.append('id', deletingId);
		const res = await fetch('?/delete', { method: 'POST', body });
		if (res.ok) window.location.reload();
	}
</script>

<div class="space-y-6">
	<div>
		<h1 class="text-2xl font-bold text-white">Ana Sayfa Bölümleri</h1>
		<p class="text-navy-400 mt-1">Ana sayfa bloklarını yönetin</p>
	</div>

	<FilterBar onSearch={(q) => (search = q)} searchPlaceholder="Bölüm ara...">
		{#snippet actions()}
			<Button onclick={openAdd}>Yeni Bölüm</Button>
		{/snippet}
	</FilterBar>

	<DataTable {columns} data={filtered()} emptyMessage="Bölüm yok">
		{#snippet children({ row })}
			<td class="px-6 py-4 text-sm text-white">{row.display_order}</td>
			<td class="px-6 py-4 text-sm text-white"><a class="hover:text-gold-400" href={'/admin/home-sections/' + row.id}>{row.section_key}</a></td>
			<td class="px-6 py-4 text-sm text-navy-300">{row.section_type}</td>
			<td class="px-6 py-4 text-sm text-white">{row.title || '-'}</td>
			<td class="px-6 py-4">{#if row.status === 'ACTIVE'}<Badge variant="success">Aktif</Badge>{:else}<Badge variant="neutral">Pasif</Badge>{/if}</td>
			<td class="px-6 py-4 text-right">
				<div class="flex items-center justify-end gap-1">
					<button class="p-1.5 rounded-lg text-navy-400 hover:text-white hover:bg-navy-800" onclick={() => openEdit(row)}>Düzenle</button>
					<button class="p-1.5 rounded-lg text-navy-400 hover:text-red-400 hover:bg-navy-800" onclick={() => openDelete(row.id)}>Sil</button>
				</div>
			</td>
		{/snippet}
	</DataTable>
</div>

<Modal bind:open={showModal} title={editing ? 'Bölüm Düzenle' : 'Yeni Bölüm'} size="lg" onClose={() => (showModal = false)}>
	{#snippet children()}
		<form bind:this={formEl} onsubmit={(e) => { e.preventDefault(); save(); }} class="space-y-4">
			<input type="hidden" name="id" value={editing?.id || ''} />
			<div class="grid grid-cols-2 gap-4">
				<div>
					<label for="hs-key" class="block text-sm text-navy-300 mb-1">Bölüm Anahtarı</label>
					<input id="hs-key" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" name="section_key" required value={editing?.section_key || ''} />
				</div>
				<div>
					<label for="hs-type" class="block text-sm text-navy-300 mb-1">Bölüm Türü</label>
					<select id="hs-type" name="section_type" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white">
						<option value="HERO_SLIDER" selected={editing?.section_type === 'HERO_SLIDER'}>Hero Kaydırıcı</option>
						<option value="CATEGORY_TABS" selected={editing?.section_type === 'CATEGORY_TABS'}>Kategori Sekmeleri</option>
						<option value="FEATURED" selected={editing?.section_type === 'FEATURED'}>Öne Çıkan</option>
						<option value="BEST_SELLERS" selected={editing?.section_type === 'BEST_SELLERS'}>En Çok Satanlar</option>
						<option value="COLLECTION_GRID" selected={editing?.section_type === 'COLLECTION_GRID'}>Koleksiyon Izgarası</option>
						<option value="BANNER" selected={editing?.section_type === 'BANNER'}>Afiş</option>
					</select>
				</div>
			</div>
			<div class="grid grid-cols-2 gap-4">
				<div>
					<label for="hs-title" class="block text-sm text-navy-300 mb-1">Başlık</label>
					<input id="hs-title" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" name="title" value={editing?.title || ''} />
				</div>
				<div>
					<label for="hs-subtitle" class="block text-sm text-navy-300 mb-1">Alt Başlık</label>
					<input id="hs-subtitle" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" name="subtitle" value={editing?.subtitle || ''} />
				</div>
			</div>
			<div class="grid grid-cols-2 gap-4">
				<div>
					<label for="hs-order" class="block text-sm text-navy-300 mb-1">Görüntüleme Sırası</label>
					<input id="hs-order" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" type="number" name="display_order" value={editing?.display_order || 0} />
				</div>
				<div>
					<label for="hs-status" class="block text-sm text-navy-300 mb-1">Durum</label>
					<select id="hs-status" name="status" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white">
						<option value="ACTIVE" selected={editing?.status === 'ACTIVE'}>Aktif</option>
						<option value="PASSIVE" selected={editing?.status === 'PASSIVE'}>Pasif</option>
					</select>
				</div>
			</div>
			<div class="grid grid-cols-2 gap-4">
				<div>
					<label for="hs-start" class="block text-sm text-navy-300 mb-1">Başlangıç</label>
					<input id="hs-start" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" type="datetime-local" name="starts_at" value={editing?.starts_at ? editing.starts_at.slice(0, 16) : ''} />
				</div>
				<div>
					<label for="hs-end" class="block text-sm text-navy-300 mb-1">Bitiş</label>
					<input id="hs-end" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" type="datetime-local" name="ends_at" value={editing?.ends_at ? editing.ends_at.slice(0, 16) : ''} />
				</div>
			</div>
			<div>
				<label for="hs-config" class="block text-sm text-navy-300 mb-1">Ayar JSON</label>
				<textarea id="hs-config" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white resize-none" rows="5" name="config_json">{editing?.config_json || '{}'}</textarea>
			</div>
			<div class="flex justify-end gap-2">
				<Button variant="secondary" type="button" onclick={() => (showModal = false)}>İptal</Button>
				<Button type="submit" loading={saving}>Kaydet</Button>
			</div>
		</form>
	{/snippet}
</Modal>

<ConfirmDialog bind:open={showDelete} title="Bölümü Sil" message="Bu işlem geri alınamaz." onConfirm={remove} onCancel={() => (showDelete = false)} />







