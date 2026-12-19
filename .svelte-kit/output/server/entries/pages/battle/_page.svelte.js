import { c as escape_html, n as derived, r as ensure_array_like, s as attr, t as attr_class } from "../../../chunks/server.js";
// src/routes/battle/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const names = [
			"Sour Patch Kids",
			"Reese's Pieces",
			"Skittles",
			"Lollipop",
			"Licorice",
			"Feastables"
		];
		const calories = [
			100,
			170,
			160,
			35,
			110,
			220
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
			50
		];
		const maxCalories = 800;
		const maxTeamSize = 6;
		let selected = 0;
		/** @type {number[]} */
		let team = [];
		let currentCalories = derived(() => team.reduce((total, candyIndex) => total + calories[candyIndex], 0));
		let remainingCalories = derived(() => maxCalories - currentCalories());
		$$renderer.push(`<div class="container mt-4">`);
		{
			$$renderer.push(`<!--[0--><div class="d-flex justify-content-between align-items-center mb-2"><h4 class="fw-bold mb-0">Candy Team Builder</h4> <button type="button" class="btn btn-info"${attr("disabled", team.length === 0, true)}>Next →</button></div> <p class="mb-3">Form a team of up to 6 candies and 800 calories</p> <form class="row g-2 mb-4"><div class="col-md-8"><label for="candy-select" class="form-label fw-bold">Choose a candy to add:</label> `);
			$$renderer.select({
				id: "candy-select",
				class: "form-select",
				value: selected
			}, ($$renderer) => {
				$$renderer.push(`<!--[-->`);
				const each_array = ensure_array_like(names);
				for (let i = 0, $$length = each_array.length; i < $$length; i++) {
					let name = each_array[i];
					$$renderer.option({ value: i }, ($$renderer) => {
						$$renderer.push(`${escape_html(i + 1)}. ${escape_html(name)} (${escape_html(calories[i])} cal | ${escape_html(hp[i])} HP | ${escape_html(atk[i])} ATK)`);
					});
				}
				$$renderer.push(`<!--]-->`);
			});
			$$renderer.push(`</div> <div class="col-md-4 d-flex align-items-end gap-2"><button type="submit" class="btn btn-dark flex-grow-1"${attr("disabled", team.length >= maxTeamSize || remainingCalories() - calories[selected] < 0, true)}>Add to Team</button> `);
			if (team.length > 0) $$renderer.push(`<!--[0--><button type="button" class="btn btn-outline-secondary">Reset</button>`);
			else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--></div> `);
			$$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--></form> <div${attr_class(`alert ${currentCalories() >= maxCalories || team.length >= maxTeamSize ? "alert-warning" : "alert-info"} fw-bold`)} role="alert">Calories: ${escape_html(currentCalories())} / 800 (${escape_html(remainingCalories())} remaining) |
            Team Slots: ${escape_html(team.length)} / 6</div> <h4 class="fw-bold">Your Candies</h4> <table class="table table-striped table-bordered align-middle mb-4"><thead class="table-dark"><tr><th style="width: 70px;">SLOT</th><th>CANDY</th><th>CALORIES</th><th>HP</th><th>ATK</th><th style="width: 110px;">ACTION</th></tr></thead><tbody>`);
			if (team.length === 0) $$renderer.push(`<!--[0--><tr><td colspan="6">Team is empty</td></tr>`);
			else {
				$$renderer.push(`<!--[-1--><!--[-->`);
				const each_array_1 = ensure_array_like(team);
				for (let i = 0, $$length = each_array_1.length; i < $$length; i++) {
					let candyIndex = each_array_1[i];
					$$renderer.push(`<tr><td>${escape_html(i + 1)}</td><td>${escape_html(names[candyIndex])}</td><td>${escape_html(calories[candyIndex])}</td><td>${escape_html(hp[candyIndex])}</td><td>${escape_html(atk[candyIndex])}</td><td><button type="button" class="btn btn-sm btn-outline-danger">Remove</button></td></tr>`);
				}
				$$renderer.push(`<!--]-->`);
			}
			$$renderer.push(`<!--]--></tbody></table> <h4 class="fw-bold">Candy Menu</h4> <table class="table table-striped table-bordered align-middle"><thead class="table-dark"><tr><th style="width: 70px;">ID</th><th>CANDY</th><th>CALORIES</th><th>HP</th><th>ATK</th></tr></thead><tbody><!--[-->`);
			const each_array_2 = ensure_array_like(names);
			for (let i = 0, $$length = each_array_2.length; i < $$length; i++) {
				let name = each_array_2[i];
				$$renderer.push(`<tr><td>${escape_html(i + 1)}</td><td>${escape_html(name)}</td><td>${escape_html(calories[i])}</td><td>${escape_html(hp[i])}</td><td>${escape_html(atk[i])}</td></tr>`);
			}
			$$renderer.push(`<!--]--></tbody></table> <div class="d-flex justify-content-end mt-3 mb-4"><button type="button" class="btn btn-info"${attr("disabled", team.length === 0, true)}>Next: Start Battle →</button></div>`);
		}
		$$renderer.push(`<!--]--></div>`);
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map