import * as server from '../entries/pages/admin/_page.server.ts.js';

export const index = 3;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/admin/_page.svelte.js')).default;
export { server };
export const server_id = "src/routes/admin/+page.server.ts";
export const imports = ["_app/immutable/nodes/3.DlavACUw.js","_app/immutable/chunks/DsnmJJEf.js","_app/immutable/chunks/UorLuGvS.js","_app/immutable/chunks/DmxAECQG.js","_app/immutable/chunks/BYSVIdbp.js","_app/immutable/chunks/Cr0RxcXC.js"];
export const stylesheets = [];
export const fonts = [];
