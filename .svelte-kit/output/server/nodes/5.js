

export const index = 5;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/stats/_page.svelte.js')).default;
export const imports = ["_app/immutable/nodes/5.DiiA59Xj.js","_app/immutable/chunks/C7niVNHU.js"];
export const stylesheets = [];
export const fonts = [];
