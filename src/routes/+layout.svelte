<script>
    import {page} from '$app/state';
    import '../style.scss';

    const navItems = [
        {name: 'Home', href: '/'},
        {name: 'Stats', href: '/stats'},
        {name: 'Exchange', href: '/exchange'},
        {name: 'Battle', href: '/battle'},
    ];

    let {children} = $props();
</script>
<nav class="navbar navbar-expand-lg bg-primary" data-bs-theme="dark">
    <div class="container-fluid">
        <a class="navbar-brand" href="/">CandyMon</a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent"
                aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarSupportedContent">
            <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                {#each navItems as item}
                    <li>
                        <a
                                href={item.href}
                                class="nav-link"
                                class:active={page.url.pathname === item.href}
                        >
                            {item.name}
                        </a>
                    </li>
                {/each}
            </ul>
        </div>
    </div>
</nav>
{@render children()}
