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
    const [appointments, setAppointments] = useState([]);
    const [events, setEvents] = useState([]);
    const [tasks, setTasks] = useState([]);
    const [goals, setGoals] = useState([]);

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

    const handleCreateAppointment = ({ title, description, date }) => {
        const newAppointment = { title, description, date };
        setAppointments([...appointments, newAppointment]);
        console.log("Creating", selectedButton, ":", { title, description, date });
    };

    const handleCreateEvent = ({ title, description, date }) => {
        const newEvent = { title, description, date };
        setEvents([...events, newEvent]);
        console.log("Creating", selectedButton, ":", { title, description, date });
    };

    const handleCreateTask = ({ title, description, date }) => {
        const newTask = { title, description, date };
        setTasks([...tasks, newTask]);
        console.log("Creating", selectedButton, ":", { title, description, date });
    };

    const handleCreateGoal = ({ title, description, date }) => {
        const newGoal = { title, description, date };
        setGoals([...goals, newGoal]);
        console.log("Creating", selectedButton, ":", { title, description, date });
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
                        {dropdownOpen && (
                            <div className="dropdown">
                                <div className="dropdown-content">
                                    <button onClick={() => handlePopupOpen("Appointment")}>Appointment</button>
                                    <button onClick={() => handlePopupOpen("Event")}>Event</button>
                                    <button onClick={() => handlePopupOpen("Task")}>Task</button>
                                    <button onClick={() => handlePopupOpen("Goal")}>Goal</button>
                                </div>
                            </div>
                        )}
                    </div>
                    <div className="Appointment">
                        <h2>Appointment</h2>
                        <ul>
                            {appointments.map((appointment, index) => (
                                <li key={index}>
                                    <p>{appointment.title}</p>
                                    <p>{appointment.date ? appointment.date.toDateString() : ''}</p>

                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="Task">
                        <h2>Task Today</h2>
                        {tasks.map((appointment, index) => (
                            <li key={index}>
                                <p>{appointment.title}</p>
                                <p>{appointment.date ? appointment.date.toDateString() : ''}</p>

                            </li>
                        ))}
                    </div>
                    <div className="Goal">
                        <h2>Goal</h2>
                        {goals.map((appointment, index) => (
                            <li key={index}>
                                <p>{appointment.title}</p>
                                <p>{appointment.date ? appointment.date.toDateString() : ''}</p>

                            </li>
                        ))}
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
                        {dropdownOpen && (
                            <div className="dropdown">
                                <div className="dropdown-content">
                                    <button onClick={() => handlePopupOpen("Task")}>Task</button>
                                </div>
                            </div>
                        )}
                    </div>
                    <div className="Task">
                        <h2>Task Today</h2>
                        {tasks.map((appointment, index) => (
                            <li key={index}>
                                <p>{appointment.title}</p>
                                <p>{appointment.date ? appointment.date.toDateString() : ''}</p>

                            </li>
                        ))}
                    </div>
                    <div className="Goal">
                        <h2>Goal</h2>
                        {goals.map((appointment, index) => (
                            <li key={index}>
                                <p>{appointment.title}</p>
                                <p>{appointment.date ? appointment.date.toDateString() : ''}</p>

                            </li>
                        ))}
                    </div>
                    <div>
                        <h2>Deadlines</h2>
                    </div>
                </div>
            )}
            {showPopup && (
                <Popup
                    onClose={handlePopupClose}
                    onCreate={
                        selectedButton === "Appointment" ? handleCreateAppointment :
                            selectedButton === "Event" ? handleCreateEvent :
                                selectedButton === "Task" ? handleCreateTask :
                                    handleCreateGoal
                    }
                />
            )}
        </div>
    );
}