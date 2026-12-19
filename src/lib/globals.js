import { writable } from 'svelte/store';

export let scrollY = writable(0);
export let showCarousel = writable(false);