<script lang="ts">
	import type { PageData } from './$types';
	import DataTable from '$lib/components/DataTable.svelte';
	import FilterBar from '$lib/components/FilterBar.svelte';
	import Button from '$lib/components/Button.svelte';
	import Modal from '$lib/components/Modal.svelte';
	import Badge from '$lib/components/Badge.svelte';
	import ConfirmDialog from '$lib/components/ConfirmDialog.svelte';

	let { data }: { data: PageData } = $props();
	const reviews = data.reviews as any[];
	const products = data.products as any[];
	let search = $state('');
	let showModal = $state(false);
	let showDelete = $state(false);
	let editing: any = $state(null);
	let deletingId = $state('');
	let saving = $state(false);
	let formEl: HTMLFormElement;

	const columns = [
		{ key: 'product_title', label: 'Ürün' },
		{ key: 'author_name', label: 'Yazar', sortable: true },
		{ key: 'city', label: 'Şehir', width: '120px' },
		{ key: 'rating', label: 'Puan', width: '80px', sortable: true },
		{ key: 'status', label: 'Durum', width: '100px' },
		{ key: 'actions', label: '', width: '110px' }
	];

	function filtered() {
		if (!search) return reviews;
		const q = search.toLowerCase();
		return reviews.filter((r: any) =>
			String(r.author_name).toLowerCase().includes(q) ||
			String(r.product_title).toLowerCase().includes(q)
		);
	}

	function badge(status: string) {
		if (status === 'PUBLISHED') return 'success';
		if (status === 'PENDING') return 'warning';
		if (status === 'HIDDEN') return 'danger';
		return 'neutral';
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
		<h1 class="text-2xl font-bold text-white">Yorumlar</h1>
		<p class="text-navy-400 mt-1">Ürün yorumlarını yönetin</p>
	</div>

	<FilterBar onSearch={(q) => (search = q)} searchPlaceholder="Yorum ara...">
		{#snippet actions()}
			<Button onclick={openAdd}>Yeni Yorum</Button>
		{/snippet}
	</FilterBar>

	<DataTable {columns} data={filtered()} emptyMessage="Yorum yok">
		{#snippet children({ row })}
			<td class="px-6 py-4 text-sm text-white">{row.product_title}</td>
			<td class="px-6 py-4 text-sm text-white">{row.author_name}</td>
			<td class="px-6 py-4 text-sm text-navy-300">{row.city || '-'}</td>
			<td class="px-6 py-4 text-sm text-white">{row.rating}/5</td>
			<td class="px-6 py-4"><Badge variant={badge(row.status)}>{row.status}</Badge></td>
			<td class="px-6 py-4 text-right">
				<div class="flex items-center justify-end gap-1">
					<button class="p-1.5 rounded-lg text-navy-400 hover:text-white hover:bg-navy-800" onclick={() => openEdit(row)}>Düzenle</button>
					<button class="p-1.5 rounded-lg text-navy-400 hover:text-red-400 hover:bg-navy-800" onclick={() => openDelete(row.id)}>Sil</button>
				</div>
			</td>
		{/snippet}
	</DataTable>
</div>

<Modal bind:open={showModal} title={editing ? 'Yorum Düzenle' : 'Yeni Yorum'} size="lg" onClose={() => (showModal = false)}>
	{#snippet children()}
		<form bind:this={formEl} onsubmit={(e) => { e.preventDefault(); save(); }} class="space-y-4">
			<input type="hidden" name="id" value={editing?.id || ''} />
			<div class="grid grid-cols-2 gap-4">
				<div>
					<label for="rv-product" class="block text-sm text-navy-300 mb-1">Ürün</label>
					<select id="rv-product" name="product_id" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" required>
						<option value="">Ürün seçin</option>
						{#each products as p}
							<option value={p.id} selected={editing?.product_id === p.id}>{p.title}</option>
						{/each}
					</select>
				</div>
				<div>
					<label for="rv-author" class="block text-sm text-navy-300 mb-1">Yazar</label>
					<input id="rv-author" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" type="text" name="author_name" required value={editing?.author_name || ''} />
				</div>
			</div>
			<div class="grid grid-cols-3 gap-4">
				<div>
					<label for="rv-city" class="block text-sm text-navy-300 mb-1">Şehir</label>
					<input id="rv-city" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" type="text" name="city" value={editing?.city || ''} />
				</div>
				<div>
					<label for="rv-rating" class="block text-sm text-navy-300 mb-1">Puan</label>
					<input id="rv-rating" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" type="number" min="1" max="5" name="rating" value={editing?.rating || 5} />
				</div>
				<div>
					<label for="rv-status" class="block text-sm text-navy-300 mb-1">Durum</label>
					<select id="rv-status" name="status" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white">
						<option value="PUBLISHED" selected={editing?.status === 'PUBLISHED'}>Yayında</option>
						<option value="PENDING" selected={editing?.status === 'PENDING'}>Beklemede</option>
						<option value="HIDDEN" selected={editing?.status === 'HIDDEN'}>Gizli</option>
					</select>
				</div>
			</div>
			<div>
				<label for="rv-text" class="block text-sm text-navy-300 mb-1">Yorum</label>
				<textarea id="rv-text" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white resize-none" rows="4" name="review_text" required>{editing?.review_text || ''}</textarea>
			</div>
			<div class="grid grid-cols-2 gap-4">
				<div>
					<label for="rv-size" class="block text-sm text-navy-300 mb-1">Beden Bilgisi</label>
					<input id="rv-size" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" type="text" name="size_info" value={editing?.size_info || ''} />
				</div>
				<div>
					<label for="rv-fit" class="block text-sm text-navy-300 mb-1">Kalıp Bilgisi</label>
					<input id="rv-fit" class="w-full px-4 py-2.5 bg-navy-950 border border-navy-700 rounded-lg text-white" type="text" name="fit_info" value={editing?.fit_info || ''} />
				</div>
			</div>
			<label class="flex items-center gap-2 text-sm text-white"><input type="checkbox" name="verified_purchase" checked={editing ? Boolean(editing.verified_purchase) : false} /> Doğrulanmış Alışveriş</label>
			<div class="flex justify-end gap-2">
				<Button variant="secondary" type="button" onclick={() => (showModal = false)}>İptal</Button>
				<Button type="submit" loading={saving}>Kaydet</Button>
			</div>
		</form>
	{/snippet}
</Modal>

<ConfirmDialog bind:open={showDelete} title="Yorumu Sil" message="Bu işlem geri alınamaz." onConfirm={remove} onCancel={() => (showDelete = false)} />






