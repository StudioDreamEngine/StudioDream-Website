
<script lang="ts">
	import { page } from '$app/state';
    import ErrorImage from '#lib/assets/Errors/Someone.png';
</script>

<title>{page.status}</title>

<h2>{page.status}</h2>
<div>
    <h3>
        {page.error.message}
    </h3>
    <img alt="Ops!" src={ErrorImage} />
</div>

<style>
    div {
        text-align: center;
    }
</style>