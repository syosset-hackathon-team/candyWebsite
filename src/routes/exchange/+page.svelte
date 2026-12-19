<script>
    let candies = $state([
        { name: "Sour Patch Kids", value: 10 },
        { name: "Reese's Pieces", value: 15 },
        { name: "Skittles", value: 12 }
    ]);

    let newName = $state('');
    let newValue = $state('');
    let addError = $state('');

    let editingIndex = $state();
    let editName = $state('');
    let editValue = $state('');
    let editError = $state('');

    let tradeAwayIndex = $state(0);
    let tradeForIndex = $state(1);
    let tradeAwayCount = $state(1);
    let tradeForCount = $state(1);

    /**
     * @param {Event} e
     */
    function addCandy(e) {
        e.preventDefault();
        const trimmed = newName.trim();
        const val = Number(newValue);

        if (!trimmed || newValue === '' || Number.isNaN(val)) {
            addError = 'Please enter a valid candy name and numeric value.';
            return;
        }

        candies.push({ name: trimmed, value: val });
        newName = '';
        newValue = '';
        addError = '';
    }

    /**
     * @param {number} index
     */
    function startEdit(index) {
        editingIndex = index;
        editName = candies[index].name;
        editValue = String(candies[index].value);
        editError = '';
    }

    function cancelEdit() {
        editingIndex = null;
        editError = '';
    }

    /**
     * @param {number} index
     */
    function saveEdit(index) {
        const trimmed = editName.trim();
        const val = Number(editValue);

        if (!trimmed || editValue === '' || Number.isNaN(val)) {
            editError = 'Enter a valid name and number.';
            return;
        }

        candies[index] = { name: trimmed, value: val };
        editingIndex = null;
        editError = '';
    }

    /**
     * @param {number} index
     */
    function removeCandy(index) {
        candies.splice(index, 1);

        if (editingIndex === index) {
            cancelEdit();
        } else if (editingIndex !== null && editingIndex > index) {
            editingIndex--;
        }

        if (tradeAwayIndex >= candies.length) {
            tradeAwayIndex = Math.max(0, candies.length - 1);
        }
        if (tradeForIndex >= candies.length) {
            tradeForIndex = Math.max(0, candies.length - 1);
        }
    }

    let tradeResult = $derived.by(() => {
        if (candies.length === 0) return { text: 'Add candies first to make a trade.', style: 'alert-secondary' };

        const itemAway = candies[tradeAwayIndex];
        const itemFor = candies[tradeForIndex];

        if (!itemAway || !itemFor) return { text: 'Select valid candies.', style: 'alert-secondary' };

        const totalAway = itemAway.value * (Number(tradeAwayCount) || 0);
        const totalFor = itemFor.value * (Number(tradeForCount) || 0);

        if (totalAway > totalFor) {
            return { text: `Do not make this trade, not worth it (${totalAway} vs ${totalFor})`, style: 'alert-danger' };
        } else if (totalAway < totalFor) {
            return { text: `Shhh do the trade, ur scamming them (${totalAway} vs ${totalFor})`, style: 'alert-success' };
        } else {
            return { text: `Fair trade! (${totalAway} vs ${totalFor})`, style: 'alert-warning' };
        }
    });
</script>

<div class="container mt-4">
    <h4 class="fw-bold">Add a Candy</h4>
    <form class="row g-2 mb-4" onsubmit={addCandy}>
        <div class="col-md-5">
            <label for="candy-name" class="form-label fw-bold">Candy Name:</label>
            <input id="candy-name" type="text" class="form-control" placeholder="e.g. Lollipop" bind:value={newName} />
        </div>
        <div class="col-md-4">
            <label for="candy-val" class="form-label fw-bold">Value:</label>
            <input id="candy-val" type="number" class="form-control" placeholder="e.g. 20" bind:value={newValue} />
        </div>
        <div class="col-md-3 d-flex align-items-end">
            <button type="submit" class="btn btn-dark w-100">Add Candy</button>
        </div>
        {#if addError}
            <div class="text-danger small mt-1">{addError}</div>
        {/if}
    </form>

    <h4 class="fw-bold">Candy List</h4>
    {#if editError}
        <div class="text-danger small mb-2">{editError}</div>
    {/if}
    <table class="table table-striped table-bordered align-middle mb-4">
        <thead class="table-dark">
        <tr>
            <th>CANDY</th>
            <th>VALUE</th>
            <th style="width: 160px;">ACTIONS</th>
        </tr>
        </thead>
        <tbody>
        {#if candies.length === 0}
            <tr>
                <td colspan="3" class="text-muted">No candies added yet.</td>
            </tr>
        {:else}
            {#each candies as candy, i}
                <tr>
                    {#if editingIndex === i}
                        <td>
                            <input type="text" class="form-control form-control-sm" bind:value={editName} />
                        </td>
                        <td>
                            <input type="number" class="form-control form-control-sm" bind:value={editValue} />
                        </td>
                        <td>
                            <div class="d-flex gap-1">
                                <button type="button" class="btn btn-sm btn-success" onclick={() => saveEdit(i)}>Save</button>
                                <button type="button" class="btn btn-sm btn-secondary" onclick={cancelEdit}>Cancel</button>
                            </div>
                        </td>
                    {:else}
                        <td>{candy.name}</td>
                        <td>{candy.value}</td>
                        <td>
                            <div class="d-flex gap-1">
                                <button type="button" class="btn btn-sm btn-outline-primary" onclick={() => startEdit(i)}>Edit</button>
                                <button type="button" class="btn btn-sm btn-outline-danger" onclick={() => removeCandy(i)}>Remove</button>
                            </div>
                        </td>
                    {/if}
                </tr>
            {/each}
        {/if}
        </tbody>
    </table>

    <h4 class="fw-bold">Trade Evaluator</h4>
    <div class="row g-3 mb-3">
        <div class="col-md-6">
            <label for="trade-away" class="form-label fw-bold">Trade Away:</label>
            <select id="trade-away" class="form-select mb-2" bind:value={tradeAwayIndex}>
                {#each candies as candy, i}
                    <option value={i}>{candy.name} (Value: {candy.value})</option>
                {/each}
            </select>
            <label for="away-count" class="form-label fw-bold">Quantity:</label>
            <input id="away-count" type="number" min="1" class="form-control" bind:value={tradeAwayCount} />
        </div>

        <div class="col-md-6">
            <label for="trade-for" class="form-label fw-bold">Trade For:</label>
            <select id="trade-for" class="form-select mb-2" bind:value={tradeForIndex}>
                {#each candies as candy, i}
                    <option value={i}>{candy.name} (Value: {candy.value})</option>
                {/each}
            </select>
            <label for="for-count" class="form-label fw-bold">Quantity:</label>
            <input id="for-count" type="number" min="1" class="form-control" bind:value={tradeForCount} />
        </div>
    </div>

    <div class="alert {tradeResult.style} fw-bold" role="alert">
        {tradeResult.text}
    </div>
</div>
