<script>
    import SimplifiedLogo from '#lib/assets/SimplifiedLogo.png';
    import {goto} from "$app/navigation";
</script>

<nav>
    <!-- svelte-ignore a11y_consider_explicit_label -->
    <button id="nav-logo">
        <img alt="StudioDream Icon" src={SimplifiedLogo} />
    </button>

    <button onclick={() => goto("/")}>Home</button>
    <button onclick={() => goto("/downloads")}>Download</button>
    <button onclick={() => window.location = "https://docs.studiodream.dev/"}>Documentation</button>
    <button onclick={() => goto("/team")}>The Team</button>
    <button onclick={() => window.location = "https://github.com/StudioDreamEngine/StudioDream"}>GitHub</button>
</nav>

<style>
    nav button {
        margin: 0.5em;
        width: fit-content;

        padding-left: 1em;
        padding-right: 1em;

        border-radius: 10vw;
        border-color: transparent;

        background-color: rgba(0,0,0,0.2);
        font-size: 1.5em;
        color: white;
    }

    #nav-logo {
        font-size: 14px !important;
        margin-left: 2em !important;

        background-color: transparent !important;
        border-color: transparent !important;

        width: 5em !important;
        padding: 0 !important;
    }

    #nav-logo img {
        width: 100%;
        height: 100%;
    }

	nav {
        position: absolute;
        overflow: hidden;

        /* center it the lazy way for now */
        top: 1em;
        left: 50%;
        transform: translateX(-50%);

        border-radius: 10vw;
        z-index: 100;

        height: 5em;
        width: 60vw;

        display: flex;

        background-color: rgba(0,0,0,0.2);
    }
</style>