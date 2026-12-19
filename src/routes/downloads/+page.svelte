<script>
    import {goto} from "$app/navigation";

    import Tux from '#lib/assets/OS/Tux.png';
    import Window from '#lib/assets/OS/Window.png';

    /**
	 * @param {string} url
	 */
    function OpenInNewTab(url) {
        // @ts-ignore
        window.open(url, '_blank').focus();
    }
</script>

<title>Download</title>

<h1>Downloads</h1>
<p>Download the latest StudioDream release here!</p>
<br /><br /><br />

<h2>Launcher Downloads</h2>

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
<h2>Latest Release</h2>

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
