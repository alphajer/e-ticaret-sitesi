<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Column {
		key: string;
		label: string;
		sortable?: boolean;
		width?: string;
	}

	interface Props {
		columns: Column[];
		data: any[];
		loading?: boolean;
		emptyMessage?: string;
		onRowClick?: (row: any) => void;
		children?: Snippet<[{ row: any; index: number }]>;
	}

	let {
		columns,
		data,
		loading = false,
		emptyMessage = 'Veri bulunamadı',
		onRowClick,
		children
	}: Props = $props();

	let sortKey = $state('');
	let sortDir = $state<'asc' | 'desc'>('asc');

	function handleSort(key: string) {
		if (sortKey === key) {
			sortDir = sortDir === 'asc' ? 'desc' : 'asc';
		} else {
			sortKey = key;
			sortDir = 'asc';
		}
	}

	let sortedData = $derived(() => {
		if (!sortKey) return data;
		return [...data].sort((a, b) => {
			const aVal = a[sortKey];
			const bVal = b[sortKey];
			if (aVal === bVal) return 0;
			const comparison = aVal < bVal ? -1 : 1;
			return sortDir === 'asc' ? comparison : -comparison;
		});
	});
</script>

<div class="overflow-x-auto rounded-lg border border-navy-800">
	<table class="w-full">
		<thead class="bg-navy-900">
			<tr>
				{#each columns as col}
					<th
						class="px-6 py-3 text-left text-xs font-medium text-navy-300 uppercase tracking-wider {col.sortable ? 'cursor-pointer hover:text-white select-none' : ''}"
						style={col.width ? `width: ${col.width}` : ''}
						onclick={() => col.sortable && handleSort(col.key)}
					>
						<div class="flex items-center gap-2">
							{col.label}
							{#if col.sortable && sortKey === col.key}
								<svg class="w-4 h-4 {sortDir === 'desc' ? 'rotate-180' : ''}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7" />
								</svg>
							{/if}
						</div>
					</th>
				{/each}
			</tr>
		</thead>
		<tbody class="divide-y divide-navy-800 bg-navy-950">
			{#if loading}
				<tr>
					<td colspan={columns.length} class="px-6 py-12 text-center">
						<div class="flex justify-center">
							<div class="animate-spin rounded-full h-8 w-8 border-b-2 border-gold-400"></div>
						</div>
					</td>
				</tr>
			{:else if sortedData().length === 0}
				<tr>
					<td colspan={columns.length} class="px-6 py-12 text-center text-navy-400">
						{emptyMessage}
					</td>
				</tr>
			{:else if children}
				{#each sortedData() as row, i}
					<tr
						class="hover:bg-navy-900/50 transition-colors {onRowClick ? 'cursor-pointer' : ''}"
						onclick={() => onRowClick?.(row)}
					>
						{@render children({ row, index: i })}
					</tr>
				{/each}
			{/if}
		</tbody>
	</table>
</div>

