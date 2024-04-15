// Language: JavaScript (React)
import LoadSpotify from '../Script/LoadSpotify'
import '../Style/spotify.css'

// Function: This component represents the Spotify section in the application. It includes a form to enter a Spotify playlist URL and displays the playlist using the LoadSpotify component.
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