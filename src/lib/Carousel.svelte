<script>
    import { onDestroy, onMount } from "svelte";
    import { expoOut as animator } from "svelte/easing";

    let { images } = $props()

    /**
	 * @type {[][]}
	 */
    let imageElements = []

    /**
	 * @type {any[]}
	 */
    let renderedImages = []

    /**
	 * @type {HTMLCanvasElement}
	*/
    let canvas;
    let w = $state(800);
    let h = $state(600);

    let time = 0;
    let lastTime = 0;
    let carouselOffset = 0;
    let assumedWidth = 0;

    /**
     * @param {number} index
     */
    function configureRender(index) {
        renderedImages = []

        for (let i = -1; i <= 3; i++) {
            renderedImages[i] = imageElements[(index + i) % imageElements.length]
        }
    }

    /**
	 * @param {CanvasRenderingContext2D} ctx
	 * @param {HTMLImageElement} image
	 * @param {number} x
	 * @param {number} y
     * @param {number} scale
	 */
    function drawImage(ctx, image, x, y, scale) {
        let imageW = assumedWidth * scale;
        let imageH = (assumedWidth/image.width) * image.height * scale;

        ctx.drawImage(image, x + w/2 - imageW/2, y + h/2 - imageH/2, imageW, imageH)
    }

    // Fuck this shit. lets make it a canva (why is css so difficult to concept)
    function update() {
        if (canvas == null) { return; }

        time += 1/60;

        let boundingRect = canvas.getBoundingClientRect()
        w = boundingRect.width;
        h = boundingRect.height;

        let ctx = canvas.getContext("2d");
        if (ctx == null) { return; }

        ctx.clearRect(0,0,w,h)

        let x = -1;

        let passedTime = time - lastTime;
        let animationFrame = animator(Math.min(1, time - lastTime))

        // loop through and render the images
        renderedImages.forEach(image => {
            let posX = (x - animationFrame);
        
            if (x == 1) {
                ctx.filter = "none"
            } else {
                ctx.filter = "blur(10px)" // Smooth blurring isnt possible without severe performance penalties.
            }

            drawImage(ctx, image, posX * assumedWidth * 0.45, 0, Math.max(0.5 - Math.abs(posX/4), 0.3))

            x += 1
        });

        if (passedTime > 1.5) {
            carouselOffset++;
            configureRender(carouselOffset)

            lastTime = time;
        }
    }

    /**
	 * @type {number | null}
	 */
    let interval; 
    
    onMount(() => {
        images.forEach((/** @type {{ src: string; }} */ element) => {
            let imageElement = new Image()
            imageElement.src = "Carousel/"+element.src
            imageElement.onload = function() {
                assumedWidth = imageElement.width
            }

            // @ts-ignore
            imageElements.push(imageElement)
        });

        configureRender(0)

        interval = setInterval(update, 1000/60)
    })

    onDestroy(() => {
        if (interval != null) {
            clearInterval(interval)
            interval = null;
        }
    })
</script>

<canvas 
    width={w}
    height={h}
    bind:this={canvas}
></canvas>

<style>
    canvas {
        width: 100%;
        height: 40em;
    }
</style>