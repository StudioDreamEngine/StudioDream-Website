<script>
	import favicon from '#lib/assets/favicon.svg';
	import Navbar from '#lib/Navbar.svelte';
	import { scrollY } from '#lib/globals.js';
	import Banner from '#lib/Banner.svelte';

	let { children } = $props();

	function UpdateScroll(result) {
		scrollY.set(result.target.scrollTop)
	}
</script>

<svelte:head>
	<link rel="stylesheet" href="/style.css" />
	<link rel="icon" href={favicon} />
</svelte:head>

<main onscroll={UpdateScroll}>
	<div id="main-inner">
		<Banner />
		{@render children()}
	</div>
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

	#main-inner {
		min-height: 100em;
		width: 100em;

		overflow-x: hidden;
		position: relative;
		left: 50%;
		transform: translateX(-50%);
	}
</style>