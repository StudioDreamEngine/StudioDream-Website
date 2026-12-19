<script>
	import favicon from '#lib/assets/favicon.svg';
	import Navbar from '#lib/Navbar.svelte';
	import { scrollY, showCarousel } from '#lib/globals.js';
	import Banner from '#lib/Banner.svelte';

	let { children } = $props();

	/**
	 * @param {{ target: { scrollTop: number; }; }} result
	 */
	function UpdateScroll(result) {
		scrollY.set(result.target.scrollTop)
	}

	import Carousel from "#lib/Carousel.svelte";
    
    export const images = [
        {
            alt: "Cosmic timetraveler",
            src: "1.png",
            title: "!!!",
        },
		{
            alt: "Cosmic timetraveler",
            src: "2.png",
            title: "!!!",
        },
		{
            alt: "Cosmic timetraveler",
            src: "3.png",
            title: "!!!",
        }
    ]
</script>

<svelte:head>
	<link rel="stylesheet" href="/app.css" />
	<link rel="icon" href={favicon} />

	<meta property="og:title" content="StudioDream Website" />
	<meta property="og:description" content="StudioDream is an engine that is intended to take the accessibility of Roblox, along with the awesome features engines such as Godot provide (Like Resources and scenes), and package them together.
	The engine will be licensed under EPL-2.0 and is currently being developed using Love2D and 3DreamEngine." />
	<meta property="og:url" content="https://studiodream.dev/" />
	<meta property="og:image" content="https://studiodream.dev/assets/banner.png" />
	<meta property="og:type" content="website" />
	<meta name="theme-color" content="#1a1b75" />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<main onscroll={UpdateScroll}>
	<div id="main-inner">
		<Banner />
		{@render children()}
	</div>

	{#if $showCarousel}
		<br />
		<Carousel {images} />
		<div id="carousel-pad"></div>
	{/if}
</main>

<Navbar />

<style>
	main {
		height: 100vh;

		overflow-x: hidden;
		overflow-y: scroll;
	}

	@media screen and (max-width: 100em) {
		#main-inner {
			width: 100vw !important;
		}
	}

	#carousel-pad {
		min-height: 50em
	}

	#main-inner {
		width: 100em;

		overflow-x: hidden;
		position: relative;
		left: 50%;
		transform: translateX(-50%);
	}
</style>