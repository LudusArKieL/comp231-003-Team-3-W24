// Language: JavaScript (React)
// Framework: React
// Packages: react-router-domimport { useMatch, useResolvedPath } from "react-router-dom";
import { useMatch, useResolvedPath } from "react-router-dom";
import axios from 'axios';
import { useState } from "react";
import { CustomLink } from '../Script/link';
import { IoIosMenu } from "react-icons/io";
import { AiOutlineArrowLeft, AiOutlineArrowRight, AiOutlineFundProjectionScreen, AiOutlineCalendar } from "react-icons/ai";
import { CgProfile } from "react-icons/cg";
import '../Style/navStyle.css';

//Function: This component represents the navigation bar of the application. 
//It includes buttons for toggling the dashboard, navigating through months 
//in the calendar, and selecting different views.
export default function Navbar({ toggleDashboard, currentMonthMoment, incrementMonth, decrementMonth, settingView }) {
    const resolvedPath = useResolvedPath("./");
    const isCalendar = useMatch({ path: resolvedPath.pathname, end: true });

    const [dropdownOpen, setDropdownOpen] = useState(false);
    const toggleDropdown = () => {
        setDropdownOpen(!dropdownOpen);
    };

    const [showProfile, setShowProfile] = useState(false);

    // Function to toggle the profile popup display
    const toggleProfile = () => {
        setShowProfile(!showProfile);
    };
    // Function to close the profile popup
    const closeProfile = () => {
        setShowProfile(false);
    };

    const apicall = () => {
        axios.get('http://localhost:5000').then(() => {
            console.log("test!.")
        })
    }
    const handleLoginClick = () => {
        document.getElementById('id01').style.display = 'block';
    };

    const handleCloseModal = () => {
        document.getElementById('id01').style.display = 'none';
    };
    return (
        <nav className="nav">
            <button className="menu-btn">
                <IoIosMenu className="" size={34} onClick={toggleDashboard} />
            </button>
            <button onClick={apicall}> click me </button>
            <div className="site-title">
                <span><img src="" alt="" />logo</span>
                <h1><span>Time</span>Master</h1>
            </div>
            {isCalendar && (
                <div className="month">
                    <AiOutlineArrowLeft onClick={decrementMonth} />
                    <div className="calendar-header">
                        <h1>{currentMonthMoment.format('MMMM YYYY')}</h1>
                    </div>
                    <AiOutlineArrowRight onClick={incrementMonth} />
                    <div className="dropdown">
                        <button className="button-13" onClick={toggleDropdown}>view</button>
                        {dropdownOpen && (
                            <div className="dropdown-content">
                                <button className="button-13" onClick={() => settingView("Daily")}> Daily View</button>
                                <button className="button-13" onClick={() => settingView("Weekly")}>Weekly View</button>
                                <button className="button-13" onClick={() => settingView("Monthly")}>Monthly</button>
                            </div>
                        )}
                    </div>
                </div>
            )}
            <ul>
                <div className="radio-container">
                    <CustomLink to="/">
                        <label>
                            <AiOutlineCalendar className="radiobutton" />
                        </label>
                    </CustomLink>
                    <CustomLink to="/project">
                        <label>
                            <AiOutlineFundProjectionScreen className="radiobutton" />
                        </label>
                    </CustomLink>
                </div>
                <button onClick={toggleProfile}>
                    <CgProfile className="profile-icon" size={32} />
                    Login
                </button>
                {/* Pass closeProfile function as prop to Profile component */}
                {showProfile && <Profile onClose={closeProfile} />}
            </ul>
        </nav>
    )
}