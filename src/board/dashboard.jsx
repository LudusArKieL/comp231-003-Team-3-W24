import { useState } from "react";
import { useMatch, useResolvedPath } from "react-router-dom";
import { IoIosAddCircleOutline } from "react-icons/io";
import '../style/dashboard.css'

export default function Dashboard() { // Capitalized component name
    const calendar = useResolvedPath("./");
    const itscalendar = useMatch({ path: calendar.pathname, end: true });
    const project = useResolvedPath("./project");
    const itsproject = useMatch({ path: project.pathname, end: true });

    const [dropdownOpen, setDropdownOpen] = useState(false);
    const toggleDropdown = () => {
        setDropdownOpen(!dropdownOpen);
    };
    return (
        <div className='dashboard-container'>
            {itscalendar && (
                <div className='dashboard-container'>
                    <div>
                        <button className="add_btn" onClick={toggleDropdown} >
                            <IoIosAddCircleOutline size={40}></IoIosAddCircleOutline>
                            <span>
                                Create
                            </span>
                        </button>
                        {/* Dropdown content */}
                        {dropdownOpen && (
                            <div className="dropdown-container">
                                <button>Appointment</button>
                                <button>Event</button>
                                <button>Task</button>
                            </div>
                        )}
                    </div>
                    <div>
                        <h2>Schedule Today</h2>
                    </div>
                    <div>
                        <h2>Task Today </h2>
                    </div>
                    <div>
                        <h2>Goal </h2>
                    </div>
                    <div>
                        <h2>Deadlines </h2>
                    </div>
                </div>
            )}
            {itsproject && (
                <div className='dashboard-container'>
                    <div>
                        <button className="add_btn" onClick={toggleDropdown} >
                            <IoIosAddCircleOutline size={40}></IoIosAddCircleOutline>
                            <span>
                                Create
                            </span>
                        </button>
                        {/* Dropdown content */}
                        {dropdownOpen && (
                            <div className="dropdown-container">
                                <button>Task</button>
                            </div>
                        )}
                    </div>
                    <div>
                        <h2>Task Today </h2>
                    </div>
                    <div>
                        <h2>Goal </h2>
                    </div>
                    <div>
                        <h2>Deadlines </h2>
                    </div>
                </div>
            )}
        </div>
    )
}