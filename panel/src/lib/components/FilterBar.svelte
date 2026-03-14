<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		onSearch?: (query: string) => void;
		searchPlaceholder?: string;
		children?: Snippet;
		actions?: Snippet;
	}

	let {
		onSearch,
		searchPlaceholder = 'Ara...',
		children,
		actions
	}: Props = $props();

	let searchQuery = $state('');

	function handleSearch() {
		onSearch?.(searchQuery);
	}

	function handleKeydown(e: KeyboardEvent) {
		if (e.key === 'Enter') {
			handleSearch();
		}
	}
</script>

<div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
	<!-- Search -->
	{#if onSearch}
		<div class="relative flex-1 max-w-md">
			<input
				type="text"
				bind:value={searchQuery}
				onkeydown={handleKeydown}
				placeholder={searchPlaceholder}
				class="w-full pl-10 pr-4 py-2.5 bg-navy-900 border border-navy-700 rounded-lg text-white placeholder-navy-400 focus:outline-none focus:border-gold-400 focus:ring-1 focus:ring-gold-400 transition-colors"
			/>
			<svg class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-navy-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
				<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
			</svg>
		</div>
	{/if}

	<!-- Filters -->
	<div class="flex flex-wrap items-center gap-3">
		{#if children}
			{@render children()}
		{/if}
	</div>

	<!-- Actions -->
	{#if actions}
		<div class="flex items-center gap-2">
			{@render actions()}
		</div>
	{/if}
</div>
