<title>Welcome</title>

<script>
    let NewVerEngine = $state("loading...")
    import { onMount } from "svelte";
    // thank you https://github.com/mkdocs/mkdocs/discussions/3407#discussioncomment-7096275
    onMount(async () => {
        const Url = 'https://api.github.com/repos/StudioDreamEngine/StudioDream/tags';
        const response = await fetch(Url);
        const tags = await response.json();
        
        NewVerEngine = tags[0].name;
    })
</script>

<h1>Welcome to StudioDream!</h1>
<h3>Current Version: {NewVerEngine} (New Pitstop)</h3>

<br />
<p>
    StudioDream is an engine that is intended to take the accessibility of <b>Roblox</b>, along with the awesome features engines such as <b>Godot</b> provide (Like Resources and scenes), and package them together.
    <br /><br />
    The engine will be licensed under EPL-2.0 and is currently being developed using Love2D and 3DreamEngine
</p>

<h3 style="margin:1%;">We idk what to add here at the welcome page, the top pages has more stuff</h3>

<style>
	span {
		display: inline-block;
		margin-top: 6rem;
	}
</style>