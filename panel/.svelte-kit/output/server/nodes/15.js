import * as server from '../entries/pages/admin/products/_id_/_page.server.ts.js';

export const index = 15;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/admin/products/_id_/_page.svelte.js')).default;
export { server };
export const server_id = "src/routes/admin/products/[id]/+page.server.ts";
export const imports = ["_app/immutable/nodes/15.CCoYHHRX.js","_app/immutable/chunks/DsnmJJEf.js","_app/immutable/chunks/UorLuGvS.js","_app/immutable/chunks/DmxAECQG.js","_app/immutable/chunks/BYSVIdbp.js","_app/immutable/chunks/Bs9DY7NG.js","_app/immutable/chunks/CJdsXgCC.js"];
export const stylesheets = [];
export const fonts = [];
