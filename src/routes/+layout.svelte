<script>
	import favicon from '#lib/assets/favicon.svg';
	import Navbar from '#lib/Navbar.svelte';
	import { scrollY } from '#lib/globals.js';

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
		{@render children()}
	</div>
</main>

<Navbar />

<style>
	main {
		height: 100vh;
		overflow: scroll;
	}

	#main-inner {
		min-height: 100em;
	}
</style>