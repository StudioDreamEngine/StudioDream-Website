<script>
    import {goto} from "$app/navigation";

    import Tux from '#lib/assets/OS/Tux.png';
    import Window from '#lib/assets/OS/Window.png';
</script>

<title>Download</title>

<h1>Downloads</h1>
<<<<<<< HEAD
<br />

<p>You can find the latest release <a href="https://github.com/StudioDreamEngine/StudioDream/releases/latest">here</a></p>
=======
<p>Download latest StudioDream release here!</p>

<center>
    <nav>
        <img src={Window} /> 
        <p>Windows launcher</p>
        <button onclick={() => window.location = "https://github.com/StudioDreamEngine/StudioDreamLauncher/releases/latest/download/StudioDreamLauncher-Windows.zip"}>Download</button>
    </nav>
    <nav>
        <img src={Tux} /> 
        <p>Linux launcher</p>
        <button onclick={() => window.location = "https://github.com/StudioDreamEngine/StudioDreamLauncher/releases/latest/download/StudioDreamLauncher-Linux.AppImage"}>Download</button>
    </nav>
</center>

<style>
p {
    text-align: center;
    margin:1%;
    font-size: 2em;
}

button {
    border-radius: 10vw;
    border-color: transparent;

    background-color: rgba(0,0,0,0.5);
    font-size: 2em;
    color: white;
}

center {
    transform: translateX(11.5%);
    display: flex;
}
nav {
    margin:1%;
    text-align: center;
    width: 30vw;
    border-radius: 1vw;
    border-color: transparent;
    border-width:3px;
    border-style:solid;
    border-color:rgba(0,0,0,0.2);
    background-color: rgba(0,0,0,0.2);
}
button {
    text-align: center;
}
img {
   scale: 50%;
   text-align: center;
}
</style>
>>>>>>> d39808ef16a9011a57a343f613c2b56c2a4deac1
