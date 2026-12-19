<script>
    const names = [
        "Sour Patch Kids", "Reese's Pieces", "Skittles",
        "Lollipop", "Licorice", "Feastables"
    ];
    const calories = [100, 170, 160, 35, 110, 220];
    const hp = [110,170,160, 200, 120, 220];
    const atk = [24, 21, 30, 15, 9, 50];
    const enemy = [2, 5, 4, 1, 4];

    const maxCalories = 800;
    const maxTeamSize = 6;

    let step = $state('builder');

    let selected = $state(0);

    /** @type {number[]} */
    let team = $state([]);
    let errorMessage = $state('');

    let currentCalories = $derived(
        team.reduce((total, candyIndex) => total + calories[candyIndex], 0)
    );
    let remainingCalories = $derived(maxCalories - currentCalories);

    let p = $state(0);
    let e = $state(0);
    let pHp = $state(0);
    let eHp = $state(0);

    /** @type {string[]} */
    let battleLog = $state([]);
    /** @type {'' | 'win' | 'lose'} */
    let battleResult = $state('');

    /** @type {HTMLDivElement | undefined} */
    let logEl = $state();

    $effect(() => {
        if (logEl && battleLog.length) {
            logEl.scrollTop = logEl.scrollHeight;
        }
    });

    /**
     * @param {Event} event
     */
    function addCandy(event) {
        event.preventDefault();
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

    function startBattle() {
        if (team.length === 0) return;

        p = 0;
        e = 0;
        pHp = hp[team[0]];
        eHp = hp[enemy[0]];
        battleLog = [
            `Battle started! ${names[team[0]]} (HP: ${pHp}) vs ${names[enemy[0]]} (HP: ${eHp})`
        ];
        battleResult = '';
        step = 'battle';
    }

    function goBack() {
        step = 'builder';
    }

    function attack() {
        if (battleResult) return;

        const playerCandy = team[p];
        const enemyCandy = enemy[e];

        eHp -= atk[playerCandy];
        battleLog.push(`You hit ${names[enemyCandy]} for ${atk[playerCandy]}!`);

        if (eHp <= 0) {
            eHp = 0;
            battleLog.push(`${names[enemyCandy]} knocked out!`);
            e++;

            if (e < enemy.length) {
                eHp = hp[enemy[e]];
                battleLog.push(`Next up: ${names[team[p]]} (HP: ${pHp}) vs ${names[enemy[e]]} (HP: ${eHp})`);
            } else {
                battleResult = 'win';
                battleLog.push("Player wins!");
            }
            return;
        }

        pHp -= atk[enemyCandy];
        battleLog.push(`${names[enemyCandy]} hit you for ${atk[enemyCandy]}!`);

        if (pHp <= 0) {
            pHp = 0;
            battleLog.push(`${names[playerCandy]} knocked out!`);
            p++;

            if (p < team.length) {
                pHp = hp[team[p]];
                battleLog.push(`Next up: ${names[team[p]]} (HP: ${pHp}) vs ${names[enemy[e]]} (HP: ${eHp})`);
            } else {
                battleResult = 'lose';
                battleLog.push("Enemy wins!");
            }
        }
    }

    function dodge() {
        if (battleResult) return;

        battleLog.push(`You dodged ${names[enemy[e]]}'s attack!`);
    }
</script>

<div class="container mt-4">
    {#if step === 'builder'}
        <div class="d-flex justify-content-between align-items-center mb-2">
            <h4 class="fw-bold mb-0">Candy Team Builder</h4>
            <button
                    type="button"
                    class="btn btn-info"
                    disabled={team.length === 0}
                    onclick={startBattle}
            >
                Next &rarr;
            </button>
        </div>
        <p class="mb-3">
            Form a team of up to {maxTeamSize} candies and {maxCalories} calories
        </p>

        <form class="row g-2 mb-4" onsubmit={addCandy}>
            <div class="col-md-8">
                <label for="candy-select" class="form-label fw-bold">Choose a candy to add:</label>
                <select id="candy-select" class="form-select" bind:value={selected}>
                    {#each names as name, i}
                        <option value={i}>
                            {i + 1}. {name} ({calories[i]} cal | {hp[i]} HP | {atk[i]} ATK)
                        </option>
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
                <th>HP</th>
                <th>ATK</th>
                <th style="width: 110px;">ACTION</th>
            </tr>
            </thead>
            <tbody>
            {#if team.length === 0}
                <tr>
                    <td colspan="6">Team is empty</td>
                </tr>
            {:else}
                {#each team as candyIndex, i}
                    <tr>
                        <td>{i + 1}</td>
                        <td>{names[candyIndex]}</td>
                        <td>{calories[candyIndex]}</td>
                        <td>{hp[candyIndex]}</td>
                        <td>{atk[candyIndex]}</td>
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
                <th>HP</th>
                <th>ATK</th>
            </tr>
            </thead>
            <tbody>
            {#each names as name, i}
                <tr>
                    <td>{i + 1}</td>
                    <td>{name}</td>
                    <td>{calories[i]}</td>
                    <td>{hp[i]}</td>
                    <td>{atk[i]}</td>
                </tr>
            {/each}
            </tbody>
        </table>

        <div class="d-flex justify-content-end mt-3 mb-4">
            <button
                    type="button"
                    class="btn btn-info"
                    disabled={team.length === 0}
                    onclick={startBattle}
            >
                Next: Start Battle &rarr;
            </button>
        </div>
    {:else}
        <div class="d-flex justify-content-between align-items-center mb-3">
            <button type="button" class="btn btn-outline-secondary" onclick={goBack}>
                &larr; Back
            </button>
            <h4 class="fw-bold mb-0">Candy Battle</h4>
            <button type="button" class="btn btn-outline-dark" onclick={startBattle}>
                Restart
            </button>
        </div>

        {#if battleResult === 'win'}
            <div class="alert alert-success fw-bold text-center" role="alert">
                Player wins!
            </div>
        {:else if battleResult === 'lose'}
            <div class="alert alert-danger fw-bold text-center" role="alert">
                Enemy wins!
            </div>
        {/if}

        <div class="row g-3 mb-4">
            <div class="col-md-6">
                <div class="card h-100 border-primary">
                    <div class="card-header bg-success text-white fw-bold d-flex justify-content-between">
                        <span>Your Team</span>
                        <span>{Math.min(p + 1, team.length)} / {team.length}</span>
                    </div>
                    <div class="card-body">
                        {#if p < team.length}
                            <h5 class="card-title fw-bold"><img src="{team[p]}.png" style="width: 1.5rem; height: 1.5rem"/>&nbsp;{names[team[p]]}</h5>
                            <p class="mb-2">
                                HP: {pHp} / {hp[team[p]]} |
                                ATK: {atk[team[p]]}
                            </p>
                            <div class="progress" style="height: 20px;">
                                <div
                                        class="progress-bar bg-success"
                                        role="progressbar"
                                        style="width: {(pHp / hp[team[p]]) * 100}%"
                                >
                                    {pHp} HP
                                </div>
                            </div>
                        {:else}
                            <p class="text-danger fw-bold mb-0">All your candies were knocked out!</p>
                        {/if}
                    </div>
                    <div class="card-footer small border-top-0 bg-info-subtle">
                        Remaining: {team.length - p}
                    </div>
                </div>
            </div>

            <div class="col-md-6">
                <div class="card h-100 border-danger">
                    <div class="card-header bg-danger text-white fw-bold d-flex justify-content-between">
                        <span>Enemy Team</span>
                        <span>{Math.min(e + 1, enemy.length)} / {enemy.length}</span>
                    </div>
                    <div class="card-body">
                        {#if e < enemy.length}
                            <h5 class="card-title fw-bold"><img src="{enemy[e]}.png" style="width: 1.5rem; height: 1.5rem"/>&nbsp;{names[enemy[e]]}</h5>
                            <p class="mb-2">
                                HP: {eHp} / {hp[enemy[e]]} |
                                ATK: {atk[enemy[e]]}
                            </p>
                            <div class="progress" style="height: 20px;">
                                <div
                                        class="progress-bar bg-danger"
                                        role="progressbar"
                                        style="width: {(eHp / hp[enemy[e]]) * 100}%"
                                >
                                    {eHp} HP
                                </div>
                            </div>
                        {:else}
                            <p class="text-success fw-bold mb-0">All enemy candies were knocked out!</p>
                        {/if}
                    </div>
                    <div class="card-footer small border-top-0 bg-info-subtle">
                        Remaining: {enemy.length - e}
                    </div>
                </div>
            </div>
        </div>

        <div class="d-flex gap-2 mb-4">
            <button
                    type="button"
                    class="btn btn-dark flex-grow-1"
                    disabled={battleResult !== ''}
                    onclick={attack}
            >
                Attack
            </button>
            <button
                    type="button"
                    class="btn btn-outline-secondary flex-grow-1"
                    disabled={battleResult !== ''}
                    onclick={dodge}
            >
                Dodge
            </button>
        </div>

        <h5 class="fw-bold">Battle Log</h5>
        <div
                bind:this={logEl}
                class="border rounded p-3 bg-light"
                style="height: 220px; overflow-y: auto;"
        >
            {#each battleLog as entry}
                <div class="mb-1 font-monospace small">{entry}</div>
            {/each}
        </div>
    {/if}
</div>
