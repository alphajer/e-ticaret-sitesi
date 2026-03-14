<script lang="ts">
	interface Props {
		open: boolean;
		title: string;
		message: string;
		confirmText?: string;
		cancelText?: string;
		variant?: 'danger' | 'warning';
		onConfirm: () => void;
		onCancel: () => void;
	}

	let {
		open = $bindable(),
		title,
		message,
		confirmText = 'Onayla',
		cancelText = 'İptal',
		variant = 'danger',
		onConfirm,
		onCancel
	}: Props = $props();

	function handleBackdropClick(e: MouseEvent) {
		if (e.target === e.currentTarget) {
			open = false;
			onCancel();
		}
	}
</script>

{#if open}
	<div
		class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
		onclick={handleBackdropClick}
		role="dialog"
		aria-modal="true"
	>
		<div class="w-full max-w-md bg-navy-900 rounded-xl border border-navy-700 shadow-2xl">
			<div class="p-6">
				<div class="flex items-center gap-4">
					<div class="flex-shrink-0 w-10 h-10 rounded-full {variant === 'danger' ? 'bg-red-500/20' : 'bg-yellow-500/20'} flex items-center justify-center">
						<svg class="w-5 h-5 {variant === 'danger' ? 'text-red-400' : 'text-yellow-400'}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
						</svg>
					</div>
					<div>
						<h3 class="text-lg font-semibold text-white">{title}</h3>
						<p class="mt-1 text-sm text-navy-300">{message}</p>
					</div>
				</div>
			</div>
			<div class="flex justify-end gap-3 px-6 py-4 bg-navy-800/50 rounded-b-xl">
				<button
					onclick={() => { open = false; onCancel(); }}
					class="px-4 py-2 text-sm font-medium text-navy-300 hover:text-white bg-navy-700 hover:bg-navy-600 rounded-lg transition-colors"
				>
					{cancelText}
				</button>
				<button
					onclick={() => { open = false; onConfirm(); }}
					class="px-4 py-2 text-sm font-medium text-white {variant === 'danger' ? 'bg-red-500 hover:bg-red-600' : 'bg-yellow-500 hover:bg-yellow-600'} rounded-lg transition-colors"
				>
					{confirmText}
				</button>
			</div>
		</div>
	</div>
{/if}


