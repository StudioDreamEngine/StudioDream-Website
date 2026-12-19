<script>
    import Mikl from '#lib/assets/TeamIcons/Mikl.png';
    import Bloctans from '#lib/assets/TeamIcons/Bloctans.png';

    import TwitterIcon from '#lib/assets/Socials/Twitter.png';
    import TumblrIcon from '#lib/assets/Socials/Tumblr.png';
    import GithubIcon from '#lib/assets/Socials/Github.png';
    import BlueskyIcon from '#lib/assets/Socials/Bluesky.png';
</script>

<title>StudioDream - The team</title>

<h1>The Team</h1>
<br />
<p>Yup! we made this work! everythin!</p>
<h3>(Full credits, including licenses and contributors are in StudioDream itself)</h3>

<div class="dev-container horiz-center">
    <h2>Mikl</h2>
    <img alt="Its me! Mikl!" class="dev-icon" src={Mikl} />
    <p>Studio Interface, Graphics, General Support, Mascots</p>

    <div class="socials horiz-center">
        <h2>Socials</h2>
        <div class="socials-inner">
            <a target="_blank" href="https://x.com/Its_Mikl">
                <img alt="Twitter" src={TwitterIcon}/>  
            </a>
            <a target="_blank" href="https://bsky.app/profile/itsmikl.bsky.social">
                <img alt="Twitter" src={BlueskyIcon}/>  
            </a>

            <a target="_blank" href="https://github.com/Milk2010">
                <img alt="Twitter" src={GithubIcon}/>  
            </a>
        </div>
    </div>

</div>

<div class="dev-container horiz-center">
    <h2>Bloctans</h2>
    <img alt="Sup bro" class="dev-icon" src={Bloctans} />
    <p>Runtime, Studio Interface, The reason we're at this point</p>

    <div class="socials horiz-center">
        <h2>Socials</h2>
        <div class="socials-inner">
            <a target="_blank" href="https://github.com/bloctans">
                <img alt="GitHub" src={GithubIcon}/>  
            </a>
        </div>
    </div>
</div>

<div class="dev-container horiz-center">
    <h2>konadi</h2>
    <img alt="hiiiii :3" class="dev-icon" /> 
    <p>General support, Launcher creator, General Testing</p>

    <div class="socials horiz-center">
        <h2>Socials</h2>
        <div class="socials-inner">
            <a target="_blank" href="https://bsky.app/profile/konadi.bsky.social">
                <img alt="Bluesky" src={BlueskyIcon}/>  
            </a>
            <a target="_blank" href="https://github.com/konadii">
                <img alt="GitHub" src={GithubIcon}/>  
            </a>
        </div>
    </div>
</div>


<style>
    .dev-container {
        border-radius: 2em;
        border-color: transparent;
        text-align: center;
        border-width:3px;
        border-style:solid;
        border-color:rgba(0,0,0,0.2);

        width: 50%;

        background-color: rgba(0,0,0,0.2);
        
        padding: 2em;
        margin-top: 2em;
        margin-bottom: 2em;
    }

    .dev-container > * {
        margin-bottom: 1em;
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