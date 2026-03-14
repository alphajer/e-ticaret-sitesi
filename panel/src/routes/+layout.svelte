<script lang="ts">
	import favicon from '$lib/assets/favicon.svg';
	import '../app.css';

	let { children } = $props();

	let sidebarOpen = $state(true);

	const navItems = [
		{ name: 'Panel', href: '/admin', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
		{ name: 'Siparişler', href: '/admin/orders', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01' },
		{ name: 'Ürünler', href: '/admin/products', icon: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4' },
		{ name: 'Kategoriler', href: '/admin/categories', icon: 'M4 6h16M4 10h16M4 14h16M4 18h16' },
		{ name: 'Koleksiyonlar', href: '/admin/collections', icon: 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10' },
		{ name: 'İndirimler', href: '/admin/discounts', icon: 'M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4zM3 15h4v6h6v-6h4l-7-7-7 7z' },
		{ name: 'Müşteriler', href: '/admin/customers', icon: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z' },
		{ name: 'Yorumlar', href: '/admin/reviews', icon: 'M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z' },
		{ name: 'Ana Sayfa', href: '/admin/home-sections', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
	];
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>Kage Atelier - Yönetim Paneli</title>
</svelte:head>

<div class="min-h-screen bg-navy-950 text-white">
	<!-- Sidebar -->
	<aside class="fixed left-0 top-0 h-full w-64 bg-navy-900 border-r border-navy-800 flex flex-col z-50 transition-transform duration-300 {sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0">
		<!-- Logo -->
		<div class="h-16 flex items-center px-6 border-b border-navy-800">
			<h1 class="text-xl font-bold text-gold-400 tracking-wider">KAGE ATELIER</h1>
		</div>

		<!-- Navigation -->
		<nav class="flex-1 overflow-y-auto py-4">
			<ul class="space-y-1 px-3">
				{#each navItems as item}
					<li>
						<a href={item.href} class="flex items-center gap-3 px-4 py-3 text-navy-200 hover:bg-navy-800 hover:text-white rounded-lg transition-colors">
							<svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d={item.icon} />
							</svg>
							<span class="font-medium">{item.name}</span>
						</a>
					</li>
				{/each}
			</ul>
		</nav>

		<!-- User -->
		<div class="p-4 border-t border-navy-800">
			<div class="flex items-center gap-3">
				<div class="w-10 h-10 rounded-full bg-navy-700 flex items-center justify-center">
					<span class="text-sm font-semibold">A</span>
				</div>
				<div class="flex-1 min-w-0">
					<p class="text-sm font-medium truncate">Admin</p>
					<p class="text-xs text-navy-400 truncate">admin@kage.com</p>
				</div>
			</div>
		</div>
	</aside>

	<!-- Main Content -->
	<div class="lg:pl-64 min-h-screen flex flex-col">
		<!-- Top Bar -->
		<header class="h-16 bg-navy-900 border-b border-navy-800 flex items-center justify-between px-4 lg:px-8 sticky top-0 z-40">
			<button onclick={() => sidebarOpen = !sidebarOpen} class="lg:hidden p-2 rounded-lg hover:bg-navy-800">
				<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
				</svg>
			</button>

			<div class="flex items-center gap-4 ml-auto">
				<button class="p-2 rounded-lg hover:bg-navy-800 transition-colors">
					<svg class="w-5 h-5 text-navy-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
					</svg>
				</button>
			</div>
		</header>

		<!-- Page Content -->
		<main class="flex-1 p-4 lg:p-8">
			{@render children()}
		</main>
	</div>

	<!-- Mobile Overlay -->
	{#if sidebarOpen}
		<div class="fixed inset-0 bg-black/50 z-40 lg:hidden" onclick={() => sidebarOpen = false}></div>
	{/if}
</div>
