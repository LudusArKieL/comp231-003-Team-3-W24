// Language: JavaScript (React)
// Function: This component represents the Spotify playlist loader. It embeds a Spotify playlist iframe.
export default function  LoadSpotify (playlist){
  console.log(playlist)
  return (
    <div id="embed-iframe">
      <iframe title="Playlist"
        style={{ borderRadius: '12px' }}
        src="https://open.spotify.com/embed/playlist/1tgc58clsDXvS6Ecf4cMY9?utm_source=generator"
        width="100%"
        height="380px"
        allowFullScreen=""
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        loading="lazy"
      ></iframe>
    </div>
  );
};