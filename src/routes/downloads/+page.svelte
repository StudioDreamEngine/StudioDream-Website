<script>
    import {goto} from "$app/navigation";

    import Tux from '#lib/assets/OS/Tux.png';
    import Window from '#lib/assets/OS/Window.png';
    import { onMount } from "svelte";

    /**
	 * @param {string} url
	 */
    function OpenInNewTab(url) {
        // @ts-ignore
        window.open(url, '_blank').focus();
    }
    let NewVerEngine = $state("Loading...")
    let NewVerLauncher = $state("Loading...")
    // thank you https://github.com/mkdocs/mkdocs/discussions/3407#discussioncomment-7096275
    onMount(async () => {
        const Url = 'https://api.github.com/repos/StudioDreamEngine/StudioDream/tags';
        const response = await fetch(Url);
        const tags = await response.json();
        
        NewVerEngine = tags[0].name;
    })
    onMount(async () => {
        const Url2 = 'https://api.github.com/repos/StudioDreamEngine/StudioDreamLauncher/tags';
        const response2 = await fetch(Url2);
        const tags2 = await response2.json();
        
        NewVerLauncher = tags2[0].name;
    })
    
</script>

<title>Download</title>

<h1>Downloads</h1>
<p>Download the latest StudioDream release here!</p>
<br /><br /><br />

<h2>Launcher Downloads ({NewVerLauncher}) [Recommended]</h2>

<div class="layout horiz-center">
    <button class="download-button" onclick={() => {
        OpenInNewTab("https://github.com/StudioDreamEngine/StudioDreamLauncher/releases/latest/download/StudioDreamLauncher-Windows.zip")
    }}>
        <img src={Window} /> 
        <p>Windows Launcher</p>
    </button>
    <button class="download-button" onclick={() => {
        OpenInNewTab("https://github.com/StudioDreamEngine/StudioDreamLauncher/releases/latest/download/StudioDreamLauncher-Linux.AppImage")
    }}>
        <img src={Tux} /> 
        <p>Linux Launcher</p>
    </button>
</div>

<br /><br /><br />
<h2>Latest Release ({NewVerEngine})</h2>

<div class="layout horiz-center">
    <button class="download-button" onclick={() => {
        OpenInNewTab("https://github.com/StudioDreamEngine/StudioDream/releases/latest/download/StudioDream-Windows.zip")
    }}>
        <img src={Window} /> 
        <p>Windows</p>
    </button>
    <button class="download-button" onclick={() => {
        OpenInNewTab("https://github.com/StudioDreamEngine/StudioDream/releases/latest/download/StudioDream-Linux.AppImage")
    }}>
        <img src={Tux} /> 
        <p>Linux</p>
    </button>
</div>

<style>
    p {
        text-align: center;
    }

    button p {
        font-size: .75em;
    }

    button {
        border-radius: 10vw;
        border-color: transparent;

        background-color: rgba(0,0,0,0.5);
        font-size: 2em;
        color: white;
    }

    .layout {
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .download-button {
        margin: 1em;
        padding: 1em;

        text-align: center;
        height: 12em;
        width: 12em;
        
        border: 3px solid rgba(0,0,0,0.2); 
        border-radius: 1em;
    }

    .download-button {
        background-color: rgba(0,0,0,0.2);
        transition: 0.1s;
    }

    .download-button:hover {
        transition: 0.1s;
        background-color: rgba(0,0,0,0.3);
    }

    .download-button:active {
        transition: 0.1s;
        background-color: rgba(0,0,0,0.4);
    }

    img {
        width: 3em;
        height: 3em;

        margin: 3em;
    }
</style>
