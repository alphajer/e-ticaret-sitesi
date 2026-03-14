import * as server from '../entries/pages/admin/customers/_page.server.ts.js';

export const index = 6;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/admin/customers/_page.svelte.js')).default;
export { server };
export const server_id = "src/routes/admin/customers/+page.server.ts";
export const imports = ["_app/immutable/nodes/6.Bbv1L_O7.js","_app/immutable/chunks/DsnmJJEf.js","_app/immutable/chunks/UorLuGvS.js","_app/immutable/chunks/DmxAECQG.js","_app/immutable/chunks/CWR-EcqY.js","_app/immutable/chunks/Bs9DY7NG.js","_app/immutable/chunks/CJdsXgCC.js","_app/immutable/chunks/Decj267a.js","_app/immutable/chunks/B3an2D1H.js","_app/immutable/chunks/Brhid4aa.js","_app/immutable/chunks/BYSVIdbp.js","_app/immutable/chunks/Cr0RxcXC.js","_app/immutable/chunks/GyOxaW8a.js","_app/immutable/chunks/D42d7qIV.js","_app/immutable/chunks/iGxBlgw8.js"];
export const stylesheets = ["_app/immutable/assets/Button.C6D1xfEN.css"];
export const fonts = [];
