<script>
    import banner from "#lib/assets/banner.png";
    import { scrollY } from '#lib/globals.js';
    
    /**
	 * @type {HTMLDivElement}
	 */
    let bannerImage;

    scrollY.subscribe((value) => {
        if (bannerImage) {
            let translate = (value/5).toString()+"px"
            let blur = (value/100).toString()+"px"
            let z = (1-Math.min(value/1000, 0.1)).toString()

            // this is a really bad way to do this i think but i cant find a custom event system for svelte...
            bannerImage.style.transform = "translateY("+translate+") scale("+z+")";
            bannerImage.style.filter = "blur("+blur+")"
        }
    })
</script>

<div id="banner-container">
    <div bind:this={bannerImage}>
        <img src={banner} alt="Studiodream Release Banner" id="banner-image"/>
    </div>

    <div id="banner-grad" />
</div>
<br /><br /> <!-- Two hard-coded breaks -->

<style>
    #banner-image {
        background-color: white;
        width: 100em;

        position: absolute;
        left: 50%;
        top: -10em;
        transform: translateX(-50%);
    }

    #banner-container {
        height: 30em;
        width: 100%;

        overflow: hidden;
        position: relative;
    }

    #banner-grad {
        height: 100%;
        width: 100%;

        z-index: 10;
        --alpha: #00000000;

        position: absolute;

        background-image: linear-gradient(
            var(--primary),
            var(--alpha) 20%,
            var(--alpha) 90%,
            var(--primary)
        );
    }
</style>