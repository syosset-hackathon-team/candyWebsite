import { c as escape_html } from "../../chunks/server.js";
import { t as page } from "../../chunks/state.js";
// node_modules/.pnpm/@sveltejs+kit@3.5.3_@sveltejs+vite-plugin-svelte@7.3.3_svelte@5.61.1_vite@8.4.4_@types+_ba8988a2424d2e61e6fe490c464949f7/node_modules/@sveltejs/kit/src/runtime/components/error.svelte
function Error($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		$$renderer.push(`<h1>${escape_html(page.status)}</h1> <p>${escape_html(page.error?.message)}</p>`);
	});
}
export { Error as default };

//# sourceMappingURL=error.svelte.js.map