import { useState } from 'react';
import '../Style/profile.css'


class UserProfile {
    constructor(username, password, email) {
        this.username = username;
        this.password = password;
        this.email = email;
    }
}

export default function Profile({ onClose }) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [email, setEmail] = useState('');
    const [userProfiles, setUserProfiles] = useState([]);

    const handleUsernameChange = (event) => {
        setUsername(event.target.value);
    };

    const handlePasswordChange = (event) => {
        setPassword(event.target.value);
    };

    const handleEmailChange = (event) => {
        setEmail(event.target.value);
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        const newUserProfile = new UserProfile(username, password, email);
        setUserProfiles([...userProfiles, newUserProfile]);
        // Log user profile to console
        console.log('New User Profile:', newUserProfile);
        // Close the profile popup after form submission
        onClose();
    };

    return (
        <div className="Profile-PopUp">
            <div className='Profile-Container'>
                <button className="close-btn" onClick={onClose}>&times;</button>
                <h2>Login</h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="username">Username:</label>
                        <input type="text" id="username" value={username} onChange={handleUsernameChange} required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="password">Password:</label>
                        <input type="password" id="password" value={password} onChange={handlePasswordChange} required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="email">Email:</label>
                        <input type="email" id="email" value={email} onChange={handleEmailChange} required />
                    </div>
                    <button type="submit">Submit</button>
                </form>
            </div>
        </div>
    );
}