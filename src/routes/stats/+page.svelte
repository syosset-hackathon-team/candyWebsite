<script>
    const names = [
        "Sour Patch Kids", "Reese's Pieces", "Skittles",
        "Lollipop", "Licorice", "Feastables"
    ];
    let selected = $state(0);
    const types = [
        "Sour", "Chocolate", "Fruity",
        "Rock", "Bitter", "Chocolate"
    ];
    const hp = [110, 170, 160, 200, 120, 220];
    const atk = [24, 21, 30, 15, 9, 22];
    const calories = [100, 170, 160, 35, 110, 220];
    const dex = [
        "Sour kick, sweet finish.",
        "Peanut butter burst.",
        "Rainbow sugar barrage.",
        "Spinning sugar shield.",
        "Tough twisted whip.",
        "Crisp dark-cocoa crunch."
    ];
</script>

<div class="container mt-4">
    <h4 class="fw-bold">Candy Stats Viewer</h4>
    <div class="mb-3">
        <label for="dropdown" class="form-label fw-bold">Choose a candy to view stats:</label>
        <select id="dropdown" class="form-select" bind:value={selected}>
            {#each names as name, i}
                <option value={i}>{name}</option>
            {/each}
        </select>
    </div>
    <table class="table table-striped table-bordered">
        <thead class="table-dark">

        </thead>
        <tbody>
        <tr>
            <td>CANDY</td>
            <td>{names[selected]}</td>
        </tr>
        <tr>
            <td>HP</td>
            <td>{hp[selected]}</td>
        </tr>
        <tr>
            <td>ATK</td>
            <td>{atk[selected]}</td>
        </tr>
        <tr>
            <td>CAL</td>
            <td>{calories[selected]}</td>
        </tr>
        <tr>
            <td>TYPE</td>
            <td>{types[selected]}</td>
        </tr>
        <tr>
            <td>DESC</td>
            <td>{dex[selected]}</td>
        </tr>
        </tbody>
    </table>
</div>
