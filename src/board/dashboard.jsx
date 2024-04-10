import { useState } from "react";
import { IoIosAddCircleOutline } from "react-icons/io";
export default function Dashboard() { // Capitalized component name
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const toggleDropdown = () => {
        setDropdownOpen(!dropdownOpen);
    };
    return (
        <div className='dashboard-container'>
            <h1>Dashboard</h1>
            <div>
                <button className="add_btn" onClick={toggleDropdown} >
                    <IoIosAddCircleOutline size={40}>Create</IoIosAddCircleOutline>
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
                <h2>Calendar</h2>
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
    )
}