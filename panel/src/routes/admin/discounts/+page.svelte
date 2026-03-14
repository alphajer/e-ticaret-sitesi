<script lang="ts">
	import type { PageData } from './$types';
	import DataTable from '$lib/components/DataTable.svelte';
	import FilterBar from '$lib/components/FilterBar.svelte';
	import Button from '$lib/components/Button.svelte';
	import Modal from '$lib/components/Modal.svelte';
	import Badge from '$lib/components/Badge.svelte';
	import ConfirmDialog from '$lib/components/ConfirmDialog.svelte';

	let { data }: { data: PageData } = $props();
	const discounts = data.discounts as any[];
	const products = data.products as any[];
	const collections = data.collections as any[];
	let search = $state('');
	let selectedProductId = $state('');
	let showModal = $state(false);
	let showDelete = $state(false);
	let editing: any = $state(null);
	let deletingId = $state('');
	let saving = $state(false);
	let formEl: HTMLFormElement;

	const columns = [
		{ key: 'product_title', label: 'Ürün', sortable: true },
		{ key: 'code', label: 'Kod', sortable: true },
		{ key: 'title', label: 'Başlık', sortable: true },
		{ key: 'scope_type', label: 'Kapsam', width: '120px' },
		{ key: 'discount_type', label: 'Tür', width: '100px' },
		{ key: 'value', label: 'Değer', sortable: true, width: '90px' },
		{ key: 'is_active', label: 'Aktif', width: '90px' },
		{ key: 'actions', label: '', width: '110px' }
	];

	function filtered() {
		let result = discounts;
		if (selectedProductId) {
			result = result.filter((d: any) => d.product_id === selectedProductId);
		}
		if (!search) return result;
		const q = search.toLowerCase();
		return result.filter((d: any) =>
			String(d.title).toLowerCase().includes(q) ||
			String(d.code || '').toLowerCase().includes(q) ||
			String(d.product_title || '').toLowerCase().includes(q)
		);
	}

	function openAdd() {
		if (!selectedProductId) return;
		editing = null;
		showModal = true;
	}
	function openEdit(item: any) {
		editing = item;
		if (item.product_id) {
			selectedProductId = item.product_id;
		}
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
		<h1 class="text-2xl font-bold text-white">İndirimler</h1>
		<p class="text-navy-400 mt-1">İndirim kurallarını yönetin</p>
	</div>

	<FilterBar onSearch={(q) => (search = q)} searchPlaceholder="İndirim ara...">
		<select bind:value={selectedProductId} class="px-4 py-2 bg-navy-900 border border-navy-700 rounded-lg text-white min-w-[260px]">
			<option value="">Önce ürün seçin...</option>
			{#each products as p}
				<option value={p.id}>{p.title}</option>
			{/each}
		</select>
		{#snippet actions()}
			<Button onclick={openAdd} disabled={!selectedProductId}>Seçili Ürün İçin İndirim Ekle</Button>
		{/snippet}
	</FilterBar>

	<DataTable {columns} data={filtered()} emptyMessage="İndirim yok">
		{#snippet children({ row })}
			<td class="px-6 py-4 text-sm text-white">{row.product_title || '-'}</td>
			<td class="px-6 py-4 text-sm text-white">{row.code || '-'}</td>
			<td class="px-6 py-4 text-sm text-white">{row.title}</td>
			<td class="px-6 py-4 text-sm text-navy-300">{row.scope_type}</td>
			<td class="px-6 py-4 text-sm text-navy-300">{row.discount_type}</td>
			<td class="px-6 py-4 text-sm text-white">{row.value}</td>
			<td class="px-6 py-4">
				{#if row.is_active}
					<Badge variant="success">Evet</Badge>
				{:else}
					<Badge variant="neutral">Hayır</Badge>
				{/if}
			</td>
			<td class="px-6 py-4 text-right">
				<div class="flex items-center justify-end gap-1">
					<button class="p-1.5 rounded-lg text-navy-400 hover:text-white hover:bg-navy-800" onclick={() => openEdit(row)}>Düzenle</button>
					<button class="p-1.5 rounded-lg text-navy-400 hover:text-red-400 hover:bg-navy-800" onclick={() => openDelete(row.id)}>Sil</button>
				</div>
			</td>
		{/snippet}
	</DataTable>
</div>

<Modal bind:open={showModal} title={editing ? 'İndirim Düzenle' : 'Yeni İndirim'} size="lg" onClose={() => (showModal = false)}>
	{#snippet children()}
		<form bind:this={formEl} onsubmit={(e) => { e.preventDefault(); save(); }} class="space-y-4">
			<input type="hidden" name="id" value={editing?.id || ''} />
			<div class="grid grid-cols-2 gap-4">
				<div>
					<label for="dc-title" class="block text-sm text-navy-300 mb-1">Başlık</label>
					<input id="dc-title" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" type="text" name="title" required value={editing?.title || ''} />
				</div>
				<div>
					<label for="dc-code" class="block text-sm text-navy-300 mb-1">Kod</label>
					<input id="dc-code" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" type="text" name="code" value={editing?.code || ''} />
				</div>
			</div>
			<div class="grid grid-cols-3 gap-4">
				<div>
					<label for="dc-scope" class="block text-sm text-navy-300 mb-1">Kapsam</label>
					<select id="dc-scope" name="scope_type" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white">
						<option value="GLOBAL" selected={editing?.scope_type === 'GLOBAL' || (!editing && !selectedProductId)}>Genel</option>
						<option value="PRODUCT" selected={editing?.scope_type === 'PRODUCT' || (!editing && !!selectedProductId)}>Ürün</option>
						<option value="COLLECTION" selected={editing?.scope_type === 'COLLECTION'}>Koleksiyon</option>
					</select>
				</div>
				<div>
					<label for="dc-type" class="block text-sm text-navy-300 mb-1">Tür</label>
					<select id="dc-type" name="discount_type" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white">
						<option value="PERCENT" selected={editing?.discount_type === 'PERCENT'}>Yüzde</option>
						<option value="FIXED" selected={editing?.discount_type === 'FIXED'}>Sabit</option>
					</select>
				</div>
				<div>
					<label for="dc-value" class="block text-sm text-navy-300 mb-1">Değer</label>
					<input id="dc-value" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" type="number" step="0.01" name="value" required value={editing?.value || 0} />
				</div>
			</div>
			<div class="grid grid-cols-3 gap-4">
				<div>
					<label for="dc-product" class="block text-sm text-navy-300 mb-1">Ürün</label>
					<select id="dc-product" name="product_id" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white">
						<option value="">-</option>
						{#each products as p}
							<option value={p.id} selected={editing?.product_id === p.id || (!editing && selectedProductId === p.id)}>{p.title}</option>
						{/each}
					</select>
				</div>
				<div>
					<label for="dc-collection" class="block text-sm text-navy-300 mb-1">Koleksiyon</label>
					<select id="dc-collection" name="collection_id" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white">
						<option value="">-</option>
						{#each collections as c}
							<option value={c.id} selected={editing?.collection_id === c.id}>{c.title}</option>
						{/each}
					</select>
				</div>
				<div>
					<label for="dc-priority" class="block text-sm text-navy-300 mb-1">Öncelik</label>
					<input id="dc-priority" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" type="number" name="priority" value={editing?.priority || 0} />
				</div>
			</div>
			<div class="grid grid-cols-2 gap-4">
				<div>
					<label for="dc-start" class="block text-sm text-navy-300 mb-1">Başlangıç</label>
					<input id="dc-start" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" type="datetime-local" name="starts_at" value={editing?.starts_at ? editing.starts_at.slice(0, 16) : ''} />
				</div>
				<div>
					<label for="dc-end" class="block text-sm text-navy-300 mb-1">Bitiş</label>
					<input id="dc-end" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" type="datetime-local" name="ends_at" value={editing?.ends_at ? editing.ends_at.slice(0, 16) : ''} />
				</div>
			</div>
			<label class="flex items-center gap-2 text-sm text-white"><input type="checkbox" name="is_active" checked={editing ? Boolean(editing.is_active) : true} /> Aktif</label>
			<div class="flex justify-end gap-2">
				<Button variant="secondary" type="button" onclick={() => (showModal = false)}>İptal</Button>
				<Button type="submit" loading={saving}>Kaydet</Button>
			</div>
		</form>
	{/snippet}
</Modal>

<ConfirmDialog bind:open={showDelete} title="İndirimi Sil" message="Bu işlem geri alınamaz." onConfirm={remove} onCancel={() => (showDelete = false)} />






