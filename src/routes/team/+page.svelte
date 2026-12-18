<script>
    import Mikl from '#lib/assets/TeamIcons/Mikl.png';
    import Bloctans from '#lib/assets/TeamIcons/Bloctans.png';

    import TwitterIcon from '#lib/assets/Socials/Twitter.png';
    import TumblrIcon from '#lib/assets/Socials/Tumblr.png';
    import GithubIcon from '#lib/assets/Socials/Github.png';
    import BlueskyIcon from '#lib/assets/Socials/Bluesky.png';
</script>

<title>The team</title>

<h1>The Team</h1>
<h3>Yup! we made this work! everythin!</h3>

<div class="dev-container center-horizontal">
    <h2>Mikl</h2>
    <img alt="Its me! Mikl!" class="dev-icon" src={Mikl} />
    <p>Project artist, Mascot desing, Concept artist</p>

    <div class="socials center-horizontal">
        <h2>Socials</h2>
        <div class="socials-inner">
            <a href="https://x.com/Its_Mikl">
                <img alt="Twitter" src={TwitterIcon}/>  
            </a>
            <a href="https://bsky.app/profile/itsmikl.bsky.social">
                <img alt="Twitter" src={BlueskyIcon}/>  
            </a>

            <a href="https://github.com/Milk2010">
                <img alt="Twitter" src={GithubIcon}/>  
            </a>
        </div>
    </div>

</div>

<div class="dev-container center-horizontal">
    <h2>Bloctans</h2>
    <img alt="Sup" class="dev-icon" src={Bloctans} />
    <p>Project coder, basically made everything happend</p>
</div>

<div>
    <h2>konadi</h2>
    <img alt="hiiiii :3" id="dev-icon" /> 
    <p>Main tester, Launcher developer and general support</p>

    <nav>
        <h2>Socials:</h2>

        <a href="https://bsky.app/profile/konadi.bsky.social">
          <img id="socials_img" alt="Bluesky" src={BlueskyIcon}/>  
        </a>
        <a href="https://github.com/konadii">
          <img id="socials_img" alt="GitHub" src={GithubIcon}/>  
        </a>
    </nav>
</div>


<style>
    .dev-container {
        border-radius: 2em;
        border-color: transparent;
        text-align: center;
        border-width:3px;
        border-style:solid;
        border-color:rgba(0,0,0,0.2);

        background-color: rgba(0,0,0,0.2);
        
        padding: 2em;
        margin-top: 2em;
        margin-bottom: 2em;

        background-color: rgba(0,0,0,0.2);
    }

    .dev-container > * {
        margin-bottom: 1em;
    }

    .center-horizontal {
        position: relative;

        width: 50%;
        left: 50%;
        transform: translateX(-50%);
    }

    .socials-inner a {
        width: 5em;
        padding: 0.5em;
    }

    .socials-inner a img {
        width: 100%;
        height: 100%;
    }

    .dev-icon {
        width:50%;
        height:50%;
    }

    .socials-inner {
        width: 100%;

        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: center;
    }

    .socials {
        width: 50%;
        border-radius: 1em;
        border-color: transparent;

        background-color: rgba(0,0,0,0.2);
    }

    p {        
        text-align: center;
        width:100%;
    }
</style>