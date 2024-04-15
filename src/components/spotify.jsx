import LoadSpotify from '../Script/LoadSpotify'
import '../Style/spotify.css'

export default function Spotify() {
    return (
        <div className='spotify-container' id="spotify-container">
            <div className='title'>
                <h1>Spotify</h1>
            </div>
            <div className='spotify-form'>
                <form>
                    <label>
                        Enter Spotify Playlist URL:
                        <input type="text" name="playlistUrl" id="playlistUrl" />
                    </label>
                    <button type="submit">Load Playlist</button>
                </form>
            </div>
            <div id="embed-iframe">
                <LoadSpotify />
            </div>
        </div>
    );
}