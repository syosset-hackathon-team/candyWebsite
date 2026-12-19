<script>
    const names = [
        "Sour Patch Kids", "Reese's Pieces", "Skittles",
        "Lollipop", "Licorice", "Feastables"
    ];
    const calories = [100, 170, 160, 35, 110, 220];

    const maxCalories = 400;
    const maxTeamSize = 6;

    let selected = $state(0);

    /** @type {number[]} */
    let team = $state([]);
    let errorMessage = $state('');

    let currentCalories = $derived(
        team.reduce((total, candyIndex) => total + calories[candyIndex], 0)
    );

    let remainingCalories = $derived(maxCalories - currentCalories);

    /**
     * @param {Event} e
     */
    function addCandy(e) {
        e.preventDefault();
        errorMessage = '';

        if (team.length >= maxTeamSize) {
            errorMessage = `Alright you're done. You already have the maximum of ${maxTeamSize} candies.`;
            return;
        }

        const candyCalories = calories[selected];
        if (currentCalories + candyCalories > maxCalories) {
            errorMessage = `Alright you're done. Adding ${names[selected]} (${candyCalories} cal) exceeds the ${maxCalories} calorie limit.`;
            return;
        }

        team.push(selected);
    }

    /**
     * @param {number} index
     */
    function removeCandy(index) {
        team.splice(index, 1);
        errorMessage = '';
    }

    function resetTeam() {
        team = [];
        errorMessage = '';
    }
</script>

<div class="container mt-4">
    <h4 class="fw-bold">Candy Team Builder</h4>
    <p class="mb-3">
        Form a team of up to {maxTeamSize} candies and {maxCalories} calories
    </p>

    <form class="row g-2 mb-4" onsubmit={addCandy}>
        <div class="col-md-8">
            <label for="candy-select" class="form-label fw-bold">Choose a candy to add:</label>
            <select id="candy-select" class="form-select" bind:value={selected}>
                {#each names as name, i}
                    <option value={i}>{i + 1}. {name} ({calories[i]} cal)</option>
                {/each}
            </select>
        </div>
        <div class="col-md-4 d-flex align-items-end gap-2">
            <button
                    type="submit"
                    class="btn btn-dark flex-grow-1"
                    disabled={team.length >= maxTeamSize || remainingCalories - calories[selected] < 0}
            >
                Add to Team
            </button>
            {#if team.length > 0}
                <button type="button" class="btn btn-outline-secondary" onclick={resetTeam}>
                    Reset
                </button>
            {/if}
        </div>

        {#if errorMessage}
            <div class="text-danger small mt-1">{errorMessage}</div>
        {/if}
    </form>

    <div
            class="alert {currentCalories >= maxCalories || team.length >= maxTeamSize
            ? 'alert-warning'
            : 'alert-info'} fw-bold"
            role="alert"
    >
        Calories: {currentCalories} / {maxCalories} ({remainingCalories} remaining) |
        Team Slots: {team.length} / {maxTeamSize}
    </div>

    <h4 class="fw-bold">Your Candies</h4>
    <table class="table table-striped table-bordered align-middle mb-4">
        <thead class="table-dark">
        <tr>
            <th style="width: 70px;">SLOT</th>
            <th>CANDY</th>
            <th>CALORIES</th>
            <th style="width: 110px;">ACTION</th>
        </tr>
        </thead>
        <tbody>
        {#if team.length === 0}
            <tr>
                <td colspan="4">Team is empty</td>
            </tr>
        {:else}
            {#each team as candyIndex, i}
                <tr>
                    <td>{i + 1}</td>
                    <td>{names[candyIndex]}</td>
                    <td>{calories[candyIndex]}</td>
                    <td>
                        <button
                                type="button"
                                class="btn btn-sm btn-outline-danger"
                                onclick={() => removeCandy(i)}
                        >
                            Remove
                        </button>
                    </td>
                </tr>
            {/each}
        {/if}
        </tbody>
    </table>

    <h4 class="fw-bold">Candy Menu</h4>
    <table class="table table-striped table-bordered align-middle">
        <thead class="table-dark">
        <tr>
            <th style="width: 70px;">ID</th>
            <th>CANDY</th>
            <th>CALORIES</th>
        </tr>
        </thead>
        <tbody>
        {#each names as name, i}
            <tr>
                <td>{i + 1}</td>
                <td>{name}</td>
                <td>{calories[i]}</td>
            </tr>
        {/each}
        </tbody>
    </table>
</div>
