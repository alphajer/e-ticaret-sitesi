
// this file is generated — do not edit it


declare module "svelte/elements" {
	export interface HTMLAttributes<T> {
		'data-sveltekit-keepfocus'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-noscroll'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-preload-code'?:
			| true
			| ''
			| 'eager'
			| 'viewport'
			| 'hover'
			| 'tap'
			| 'off'
			| undefined
			| null;
		'data-sveltekit-preload-data'?: true | '' | 'hover' | 'tap' | 'off' | undefined | null;
		'data-sveltekit-reload'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-replacestate'?: true | '' | 'off' | undefined | null;
	}
}

export {};


declare module "$app/types" {
	export interface AppTypes {
		RouteId(): "/" | "/admin" | "/admin/categories" | "/admin/collections" | "/admin/customers" | "/admin/customers/[id]" | "/admin/discounts" | "/admin/home-sections" | "/admin/home-sections/[id]" | "/admin/orders" | "/admin/orders/[id]" | "/admin/products" | "/admin/products/new" | "/admin/products/[id]" | "/admin/reports" | "/admin/reviews";
		RouteParams(): {
			"/admin/customers/[id]": { id: string };
			"/admin/home-sections/[id]": { id: string };
			"/admin/orders/[id]": { id: string };
			"/admin/products/[id]": { id: string }
		};
		LayoutParams(): {
			"/": { id?: string };
			"/admin": { id?: string };
			"/admin/categories": Record<string, never>;
			"/admin/collections": Record<string, never>;
			"/admin/customers": { id?: string };
			"/admin/customers/[id]": { id: string };
			"/admin/discounts": Record<string, never>;
			"/admin/home-sections": { id?: string };
			"/admin/home-sections/[id]": { id: string };
			"/admin/orders": { id?: string };
			"/admin/orders/[id]": { id: string };
			"/admin/products": { id?: string };
			"/admin/products/new": Record<string, never>;
			"/admin/products/[id]": { id: string };
			"/admin/reports": Record<string, never>;
			"/admin/reviews": Record<string, never>
		};
		Pathname(): "/" | "/admin" | "/admin/categories" | "/admin/collections" | "/admin/customers" | `/admin/customers/${string}` & {} | "/admin/discounts" | "/admin/home-sections" | `/admin/home-sections/${string}` & {} | "/admin/orders" | `/admin/orders/${string}` & {} | "/admin/products" | "/admin/products/new" | `/admin/products/${string}` & {} | "/admin/reports" | "/admin/reviews";
		ResolvedPathname(): `${"" | `/${string}`}${ReturnType<AppTypes['Pathname']>}`;
		Asset(): "/robots.txt" | string & {};
	}
}