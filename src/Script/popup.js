// Language: JavaScript (React)
import { useState } from "react";
import '../Style/popup.css'

// Function: This component represents a popup for creating appointments. It includes input fields for title, description, and time.
export function Popup({ onClose, onCreate }) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [time, setTime] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        // Pass the input values to the onCreate function
        onCreate({ title, description, time });
        // Clear the input fields
        setTitle("");
        setDescription("");
        setTime("");
        // Close the popup
        onClose();
    };
    
    return (
        <div className="popup">
            <div className="popup-inner">
                <button className="close-btn" onClick={onClose}>Close</button>
                <h2>Create {title}</h2>
                <form onSubmit={handleSubmit}>
                    <label>Title:</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />
                    <label>Description:</label>
                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        required
                    ></textarea>
                    <label>Time:</label>
                    <input
                        type="text"
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        required
                    />
                    <button type="submit">Create</button>
                </form>
            </div>
        </div>
    );
}

export function PopupEvent({ onClose, onCreate }) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [time, setTime] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        // Pass the input values to the onCreate function
        onCreate({ title, description, time });
        // Clear the input fields
        setTitle("");
        setDescription("");
        setTime("");
        // Close the popup
        onClose();
    };
    
    return (
        <div className="popup">
            <div className="popup-inner">
                <button className="close-btn" onClick={onClose}>Close</button>
                <h2>Create Event</h2>
                <form onSubmit={handleSubmit}>
                    <label>Title:</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />
                    <label>Description:</label>
                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        required
                    ></textarea>
                    <label>Time:</label>
                    <input
                        type="text"
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        required
                    />
                    <button type="submit">Create</button>
                </form>
            </div>
        </div>
    );
}