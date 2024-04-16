// Language: JavaScript (React)
// Framework: React
// Packages: react-router-dom
import { useState } from "react";
import { useMatch, useResolvedPath } from "react-router-dom";
import { IoIosAddCircleOutline } from "react-icons/io";
import { Popup } from "../Script/popup";
import '../Style/dashboard.css'

//Function: This component represents the dashboard section of the application. 
//It displays different sections based on the current route (calendar or project) 
//and provides functionality to create appointments, events, tasks, and goals.
export default function Dashboard() {
    const calendar = useResolvedPath("./");
    const itscalendar = useMatch({ path: calendar.pathname, end: true });
    const project = useResolvedPath("./project");
    const itsproject = useMatch({ path: project.pathname, end: true });

    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [showPopup, setShowPopup] = useState(false);
    const [selectedButton, setSelectedButton] = useState("");
    
    const toggleDropdown = () => {
        setDropdownOpen(!dropdownOpen);
    };

    const handlePopupOpen = (buttonName) => {
        setSelectedButton(buttonName);
        setShowPopup(true);
    };

    const handlePopupClose = () => {
        setShowPopup(false);
    };

    const handleCreateAppointment = ({ title, description, time }) => {
        // Handle creation of appointment data here
        let appointment ={
            appointmentTitle : title,
            appointmentDescription : description,
            appointmentTime : time
        }
    };

    

    return (
        <div className="dashboard-container">
            {itscalendar && (
                <div className="dashboard-container">
                    <div>
                        <button className="add_btn" onClick={toggleDropdown}>
                            <IoIosAddCircleOutline size={40} />
                            <span>Create</span>
                        </button>
                        {/* Dropdown content */}
                        {dropdownOpen && (
                            <div className="dropdown">
                                <div className="dropdown-content">
                                    <button onClick={() => handlePopupOpen("Appointment")}>Appointment</button>
                                    <button onClick={() => handlePopupOpen("Event")} >Event</button>
                                    <button onClick={() => handlePopupOpen("Task")}>Task</button>
                                    <button onClick={() => handlePopupOpen("Goal")}>Goal</button>
                                </div>
                            </div>
                        )}
                    </div>
                    <div>
                        <h2>Appointment</h2>
                        <h1 value="appointmentTitle "></h1>
                    </div>
                    <div>
                        <h2>Task Today</h2>
                    </div>
                    <div>
                        <h2>Goal</h2>
                    </div>
                </div>
            )}
            {itsproject && (
                <div className="dashboard-container">
                    <div>
                        <button className="add_btn" onClick={toggleDropdown}>
                            <IoIosAddCircleOutline size={40} />
                            <span>Create</span>
                        </button>
                        {/* Dropdown content */}
                        {dropdownOpen && (
                            <div className="dropdown">
                                <div className="dropdown-content">
                                    <button onClick={() => handlePopupOpen("Task")}>
                                        Task
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                    <div>
                        <h2>Task Today</h2>
                    </div>
                    <div>
                        <h2>Goal</h2>
                    </div>
                    <div>
                        <h2>Deadlines</h2>
                    </div>
                </div>
            )}
            {/* Render the popup if showPopup state is true */}
            {showPopup && (
                <Popup
                    onClose={handlePopupClose}
                    onCreate={handleCreateAppointment}
                />
            )}
        </div>
    );
}