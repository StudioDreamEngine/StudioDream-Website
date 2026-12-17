<script>
    import Mikl from '#lib/assets/TeamIcons/Mikl.png';
    import Bloctans from '#lib/assets/TeamIcons/Bloctans.png';
    import Konadi from '#lib/assets/TeamIcons/Konadi.png';

    import TwitterIcon from '#lib/assets/Socials/Twitter.png';
    import TumblrIcon from '#lib/assets/Socials/Tumblr.png';
    import GithubIcon from '#lib/assets/Socials/Github.png';
    import BlueskyIcon from '#lib/assets/Socials/Bluesky.png';
</script>

<title>The team</title>

<h1>The Team</h1>
<h3>Yup! we made this work! everythin!</h3>

<div>
    <h2>Mikl</h2>
    <img alt="Its me! Mikl!" id="dev-icon" src={Mikl} />
    <p>Project artist, Mascot desing, Concept artist</p>

    <nav>
        <h2>Socials:</h2>
        <button id="socials" onclick={() => window.location = "https://x.com/Its_Mikl"}>
          <img id="socials_img" alt="Twitter" src={TwitterIcon}/>  
        </button>

        <button id="socials" onclick={() => window.location = "https://bsky.app/profile/itsmikl.bsky.social"}>
          <img id="socials_img" alt="Bluesky" src={BlueskyIcon}/>  
        </button>

        <button id="socials" onclick={() => window.location = "https://github.com/Milk2010"}>
          <img id="socials_img" alt="GitHub" src={GithubIcon}/>  
        </button>
    </nav>

</div>

<div>
    <h2>Bloctans</h2>
    <img alt="Sup" id="dev-icon" src={Bloctans} />
    <p>Project coder, basically made everything happend</p>
</div>

<div>
    <h2>konadi</h2>
    <img alt="hiiiii :3" id="dev-icon" src={Konadi} /> 
    <p>Main tester, Launcher developer and general support</p>

    <nav>
        <h2>Socials:</h2>

        <button id="socials" onclick={() => window.location = "https://bsky.app/profile/konadi.bsky.social"}>
          <img id="socials_img" alt="Bluesky" src={BlueskyIcon}/>  
        </button>
        <button id="socials" onclick={() => window.location = "https://github.com/konadii"}>
          <img id="socials_img" alt="GitHub" src={GithubIcon}/>  
        </button>
    </nav>
</div>


<style>
div {
  width:50%;
  margin:5%;
  transform: translateX(40%);
  border-radius: 1vw;
  border-color: transparent;
  text-align: center;
  border-width:3px;
  border-style:solid;
  border-color:rgba(0,0,0,0.2);

  background-color: rgba(0,0,0,0.2);
}

button {
    border-color: transparent;
    background-color: rgba(0,0,0,0);
}

#socials {
    width: 5em;
    height: 5em;
}
#socials_img {
    width:100%;
  height:100%;
}
#dev-icon {
    width:50%;
    height:50%;
    margin:5%;
    
    position: relative;

}
nav {
    width:100%;
    height:50%;
    border-radius: 10vw;
    border-color: transparent;
    text-align: center;
    background-color: rgba(0,0,0,0.2);
    position: relative;
}
p {
    
    transform: translateX(50%);
    width:50%;
}
</style>