import { c as escape_html, r as ensure_array_like } from "../../../chunks/server.js";
// src/routes/stats/+page.svelte
function _page($$renderer) {
	const names = [
		"Sour Patch Kids",
		"Reese's Pieces",
		"Skittles",
		"Lollipop",
		"Licorice",
		"Feastables"
	];
	let selected = 0;
	const types = [
		"Sour",
		"Chocolate",
		"Fruity",
		"Rock",
		"Bitter",
		"Chocolate"
	];
	const hp = [
		110,
		170,
		160,
		200,
		120,
		220
	];
	const atk = [
		24,
		21,
		30,
		15,
		9,
		22
	];
	const calories = [
		100,
		170,
		160,
		35,
		110,
		220
	];
	const dex = [
		"Sour kick, sweet finish.",
		"Peanut butter burst.",
		"Rainbow sugar barrage.",
		"Spinning sugar shield.",
		"Tough twisted whip.",
		"Crisp dark-cocoa crunch."
	];
	$$renderer.push(`<div class="container mt-4"><h4 class="fw-bold">Candy Stats Viewer</h4> <div class="mb-3"><label for="dropdown" class="form-label fw-bold">Choose a candy to view stats:</label> `);
	$$renderer.select({
		id: "dropdown",
		class: "form-select",
		value: selected
	}, ($$renderer) => {
		$$renderer.push(`<!--[-->`);
		const each_array = ensure_array_like(names);
		for (let i = 0, $$length = each_array.length; i < $$length; i++) {
			let name = each_array[i];
			$$renderer.option({ value: i }, ($$renderer) => {
				$$renderer.push(`${escape_html(name)}`);
			});
		}
		$$renderer.push(`<!--]-->`);
	});
	$$renderer.push(`</div> <table class="table table-striped table-bordered"><thead class="table-dark"></thead><tbody><tr><td>CANDY</td><td>${escape_html(names[selected])}</td></tr><tr><td>HP</td><td>${escape_html(hp[selected])}</td></tr><tr><td>ATK</td><td>${escape_html(atk[selected])}</td></tr><tr><td>CAL</td><td>${escape_html(calories[selected])}</td></tr><tr><td>TYPE</td><td>${escape_html(types[selected])}</td></tr><tr><td>DESC</td><td>${escape_html(dex[selected])}</td></tr></tbody></table></div>`);
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map