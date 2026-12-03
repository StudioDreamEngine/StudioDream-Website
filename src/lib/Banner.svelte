<script>
    import banner from "#lib/assets/banner.png";
    import { scrollY } from '#lib/globals.js';
    
    /**
	 * @type {HTMLDivElement}
	 */
    let bannerImage;

    scrollY.subscribe((value) => {
        if (bannerImage) {
            // this is a really bad way to do this i think but i cant find a custom event system for svelte...
            bannerImage.style.transform = "translateY("+(value/5).toString()+"px)";
        }
    })
</script>

<div id="banner-container">
    <div bind:this={bannerImage}>
        <img src={banner} alt="Studiodream Release Banner" id="banner-image"/>
    </div>
</div>

<style>
    #banner-image {
        background-color: white;
        width: 100em;

        position: relative;
        left: 50%;
        top: -10em;
        transform: translateX(-50%);
    }

    #banner-container {
        height: 30em;
        overflow: hidden;
    }
</style>