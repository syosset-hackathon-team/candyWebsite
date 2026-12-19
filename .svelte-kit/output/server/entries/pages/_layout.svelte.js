import { c as escape_html, r as ensure_array_like, s as attr, t as attr_class } from "../../chunks/server.js";
import { t as page } from "../../chunks/state.js";
// src/routes/+layout.svelte
function _layout($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const navItems = [
			{
				name: "Home",
				href: "/"
			},
			{
				name: "Stats",
				href: "/stats"
			},
			{
				name: "Exchange",
				href: "/exchange"
			},
			{
				name: "Battle",
				href: "/battle"
			}
		];
		let { children } = $$props;
		$$renderer.push(`<nav class="navbar navbar-expand-lg bg-primary" data-bs-theme="dark"><div class="container-fluid"><a class="navbar-brand" href="/">CandyMon</a> <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation"><span class="navbar-toggler-icon"></span></button> <div class="collapse navbar-collapse" id="navbarSupportedContent"><ul class="navbar-nav me-auto mb-2 mb-lg-0"><!--[-->`);
		const each_array = ensure_array_like(navItems);
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let item = each_array[$$index];
			$$renderer.push(`<li><a${attr("href", item.href)}${attr_class("nav-link", void 0, { "active": page.url.pathname === item.href })}>${escape_html(item.name)}</a></li>`);
		}
		$$renderer.push(`<!--]--></ul></div></div></nav> `);
		children($$renderer);
		$$renderer.push(`<!---->`);
	});
}
export { _layout as default };

//# sourceMappingURL=_layout.svelte.js.map