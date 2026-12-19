<title>Welcome</title>

<script>
    import { onMount, onDestroy } from "svelte";
    import { showCarousel  } from "#lib/globals.js";

    let NewVerEngine = $state("Hold on")

    onMount(async () => {
        showCarousel.set(true)

        const Url = 'https://api.github.com/repos/StudioDreamEngine/StudioDream/tags';
        const response = await fetch(Url);
        const tags = await response.json();
        
        NewVerEngine = tags[0].name;
    })

    onDestroy(() => {
        showCarousel.set(false)
    })
</script>

<h1>Welcome to StudioDream!</h1>
<h3>Current Version: {NewVerEngine} (New Pitstop)</h3>

<br />
<p style="text-align: center;">
    StudioDream is an engine that is intended to take the accessibility of <b>Roblox</b>, along with the awesome features engines such as <b>Godot</b> provide (Like Resources and scenes), and package them together.
    <br />
    The engine will be licensed under EPL-2.0 and is currently being developed using Love2D and 3DreamEngine
</p>

<br />
<h3>We dont know what to add here at the welcome page, the top pages has more stuff</h3>

<br />
<br />