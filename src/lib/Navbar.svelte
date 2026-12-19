<script>
    import SimplifiedLogo from '#lib/assets/SimplifiedLogo.png';
    import {goto} from "$app/navigation";

    /**
	 * @param {string | URL | undefined} url
	 */
    function OpenInNewTab(url) {
        // @ts-ignore
        window.open(url, '_blank').focus();
    }
</script>

<nav>
    <!-- svelte-ignore a11y_consider_explicit_label -->
    <button id="nav-logo">
        <img alt="StudioDream Icon" src={SimplifiedLogo} />
    </button>

    <button class="nav-entry" onclick={() => goto("/")}>Home</button>
    <button class="nav-entry" onclick={() => goto("/downloads")}>Download</button>
    <button class="nav-entry" onclick={() => {OpenInNewTab("https://docs.studiodream.dev/")}}>Documentation</button>
    <button class="nav-entry" onclick={() => goto("/team")}>The Team</button>
    <button class="nav-entry" onclick={() => {OpenInNewTab("https://github.com/StudioDreamEngine/StudioDream")}}>GitHub</button>
</nav>

<style>
    nav button {
        margin: 0.5em;

        border-radius: 10vw;
        border-color: transparent;

        text-overflow: ellipsis;
        text-wrap-mode: nowrap;
        overflow: hidden;
    }

    .nav-entry {
        padding-left: 1em;
        padding-right: 1em;

        background-color: rgba(0,0,0,0.2);
        font-size: 1.5em;
        color: white;

        width: 25%;
        min-width: 4em;
        max-width: fit-content;
    }

    #nav-logo {
        font-size: 14px !important;
        margin-left: 2em !important;

        background-color: transparent !important;
        border-color: transparent !important;

        flex-shrink: 0;
        width: fit-content !important;
        padding: 0 !important;
    }

    #nav-logo img {
        width: auto;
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

        width: 60vw;

        display: flex;

        background-color: rgba(0,0,0,0.2);
    }

    nav {
        height: 5em;
        transition: 0.25s;
    }

    @media screen and (max-width: 110em) {
		nav {
			width: 90vw !important;
            transition: 0.25s;
		}
	}

    @media screen and (max-width: 70em) {
        nav button {
            font-size: 1em !important;
        }

        nav {
            height: 3em;
            transition: 0.25s;
        }
    }
</style>