<title>Welcome</title>

<script>
    import { Carousel, Controls, CarouselIndicators } from "flowbite-svelte";
    import { scale } from "svelte/transition";
    import { quintOut } from "svelte/easing";

    const scaleAnimation = (node) => scale(node, { duration: 500, easing: quintOut });

    export const images = [
        {
            alt: "Cosmic timetraveler",
            src: "src/lib/assets/banner.png",
            title: "!!!",
        },
        {
            alt: "Cosmic timetraveler",
            src: "src/lib/assets/banner.png",
            title: "!!!",
        }
    ]
</script>

<h1>Welcome to StudioDream!</h1>
<h3>Current Version: 0.10 (Early Riser)</h3>

<br />
<p>
    StudioDream is an engine that is intended to take the accessibility of <b>Roblox</b>, along with the awesome features engines such as <b>Godot</b> provide (Like Resources and scenes), and package them together.
    <br /><br />
    The engine will be licensed under EPL-2.0 and is currently being developed using Love2D and 3DreamEngine
</p>

<h3 style="margin:1%;">We idk what to add here at the welcome page, the top pages has more stuff</h3>

<div>
    <Carousel {images} transition={scaleAnimation}>
        <Controls />
        <CarouselIndicators />
    </Carousel>
</div>

<style>
	span {
		display: inline-block;
		margin-top: 6rem;
	}
</style>