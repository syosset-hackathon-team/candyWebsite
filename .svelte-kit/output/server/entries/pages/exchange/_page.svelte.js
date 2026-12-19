import { a as stringify, c as escape_html, n as derived, r as ensure_array_like, s as attr, t as attr_class } from "../../../chunks/server.js";
// src/routes/exchange/+page.svelte
function _page($$renderer) {
	let candies = [
		{
			name: "Sour Patch Kids",
			value: 10
		},
		{
			name: "Reese's Pieces",
			value: 15
		},
		{
			name: "Skittles",
			value: 12
		}
	];
	let newName = "";
	let newValue = "";
	let editingIndex = void 0;
	let editName = "";
	let editValue = "";
	let tradeAwayIndex = 0;
	let tradeForIndex = 1;
	let tradeAwayCount = 1;
	let tradeForCount = 1;
	let tradeResult = derived(() => {
		if (candies.length === 0) return {
			text: "Add candies first to make a trade.",
			style: "alert-secondary"
		};
		const itemAway = candies[tradeAwayIndex];
		const itemFor = candies[tradeForIndex];
		if (!itemAway || !itemFor) return {
			text: "Select valid candies.",
			style: "alert-secondary"
		};
		const totalAway = itemAway.value * (Number(tradeAwayCount) || 0);
		const totalFor = itemFor.value * (Number(tradeForCount) || 0);
		if (totalAway > totalFor) return {
			text: `Do not make this trade, not worth it (${totalAway} vs ${totalFor})`,
			style: "alert-danger"
		};
		else if (totalAway < totalFor) return {
			text: `Shhh do the trade, ur scamming them (${totalAway} vs ${totalFor})`,
			style: "alert-success"
		};
		else return {
			text: `Fair trade! (${totalAway} vs ${totalFor})`,
			style: "alert-warning"
		};
	});
	$$renderer.push(`<div class="container mt-4"><h4 class="fw-bold">Add a Candy</h4> <form class="row g-2 mb-4"><div class="col-md-5"><label for="candy-name" class="form-label fw-bold">Candy Name:</label> <input id="candy-name" type="text" class="form-control" placeholder="e.g. Lollipop"${attr("value", newName)}/></div> <div class="col-md-4"><label for="candy-val" class="form-label fw-bold">Value:</label> <input id="candy-val" type="number" class="form-control" placeholder="e.g. 20"${attr("value", newValue)}/></div> <div class="col-md-3 d-flex align-items-end"><button type="submit" class="btn btn-dark w-100">Add Candy</button></div> `);
	$$renderer.push("<!--[-1-->");
	$$renderer.push(`<!--]--></form> <h4 class="fw-bold">Candy List</h4> `);
	$$renderer.push("<!--[-1-->");
	$$renderer.push(`<!--]--> <table class="table table-striped table-bordered align-middle mb-4"><thead class="table-dark"><tr><th>CANDY</th><th>VALUE</th><th style="width: 160px;">ACTIONS</th></tr></thead><tbody>`);
	if (candies.length === 0) $$renderer.push(`<!--[0--><tr><td colspan="3">No candies added yet.</td></tr>`);
	else {
		$$renderer.push(`<!--[-1--><!--[-->`);
		const each_array = ensure_array_like(candies);
		for (let i = 0, $$length = each_array.length; i < $$length; i++) {
			let candy = each_array[i];
			$$renderer.push(`<tr>`);
			if (editingIndex === i) $$renderer.push(`<!--[0--><td><input type="text" class="form-control form-control-sm"${attr("value", editName)}/></td> <td><input type="number" class="form-control form-control-sm"${attr("value", editValue)}/></td> <td><div class="d-flex gap-1"><button type="button" class="btn btn-sm btn-success">Save</button> <button type="button" class="btn btn-sm btn-secondary">Cancel</button></div></td>`);
			else $$renderer.push(`<!--[-1--><td>${escape_html(candy.name)}</td> <td>${escape_html(candy.value)}</td> <td><div class="d-flex gap-1"><button type="button" class="btn btn-sm btn-outline-secondary">Edit</button> <button type="button" class="btn btn-sm btn-outline-danger">Remove</button></div></td>`);
			$$renderer.push(`<!--]--></tr>`);
		}
		$$renderer.push(`<!--]-->`);
	}
	$$renderer.push(`<!--]--></tbody></table> <h4 class="fw-bold">Trade Evaluator</h4> <div class="row g-3 mb-3"><div class="col-md-6"><label for="trade-away" class="form-label fw-bold">Trade Away:</label> `);
	$$renderer.select({
		id: "trade-away",
		class: "form-select mb-2",
		value: tradeAwayIndex
	}, ($$renderer) => {
		$$renderer.push(`<!--[-->`);
		const each_array_1 = ensure_array_like(candies);
		for (let i = 0, $$length = each_array_1.length; i < $$length; i++) {
			let candy = each_array_1[i];
			$$renderer.option({ value: i }, ($$renderer) => {
				$$renderer.push(`${escape_html(candy.name)} (Value: ${escape_html(candy.value)})`);
			});
		}
		$$renderer.push(`<!--]-->`);
	});
	$$renderer.push(` <label for="away-count" class="form-label fw-bold">Quantity:</label> <input id="away-count" type="number" min="1" class="form-control"${attr("value", tradeAwayCount)}/></div> <div class="col-md-6"><label for="trade-for" class="form-label fw-bold">Trade For:</label> `);
	$$renderer.select({
		id: "trade-for",
		class: "form-select mb-2",
		value: tradeForIndex
	}, ($$renderer) => {
		$$renderer.push(`<!--[-->`);
		const each_array_2 = ensure_array_like(candies);
		for (let i = 0, $$length = each_array_2.length; i < $$length; i++) {
			let candy = each_array_2[i];
			$$renderer.option({ value: i }, ($$renderer) => {
				$$renderer.push(`${escape_html(candy.name)} (Value: ${escape_html(candy.value)})`);
			});
		}
		$$renderer.push(`<!--]-->`);
	});
	$$renderer.push(` <label for="for-count" class="form-label fw-bold">Quantity:</label> <input id="for-count" type="number" min="1" class="form-control"${attr("value", tradeForCount)}/></div></div> <div${attr_class(`alert ${stringify(tradeResult().style)} fw-bold`)} role="alert">${escape_html(tradeResult().text)}</div></div>`);
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map