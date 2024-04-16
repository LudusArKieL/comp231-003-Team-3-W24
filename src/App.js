// Language: JavaScript (React)
// Framework: React
// Packages: axios, react-router-dom, moment
import React, { useState } from 'react';
import axios from 'axios';
import { Route, Routes } from "react-router-dom"
import Navbar from './board/NavBar';
import Home from './pages/Home';
import Dashboard from './board/dashboard';
import Rightboard from './board/rightboard';
import Project from './pages/Project';
import Profile from './pages/Profile';
import About from './pages/About';
import moment from 'moment';

// Function: This component represents the main application. It manages the state of various UI components and renders them accordingly.
function App() {
    // State variables
    const [isDashboardOpen, setDashboardOpen] = useState(true);
    const [isRightboardOpen, setRightboardOpen] = useState(true);
    const [isComponentsOpen, setComponentsOpen] = useState(true);
    const [activeComponent, setActiveComponent] = useState("");
    const [componentToRender, setComponentToRender] = useState("");
    const [currentView, setCurrentView] = useState("");
    const [currentMonthMoment, setCurrentMonth] = useState(moment());

    // Function to set the current view
    const setView = (view) => {
        setCurrentView(view);
    }

    // Function to toggle the dashboard visibility
    const toggleDashboard = () => {
        setDashboardOpen(!isDashboardOpen);
    };

    // Function to toggle the rightboard visibility
    const toggleRightboard = () => {
        setRightboardOpen(!isRightboardOpen);
        if (!isComponentsOpen) {
            setComponentsOpen(!isComponentsOpen)
        }
    };

    // Function to toggle the visibility of components and set which component to render
    const toggleComponents = (Component, render) => {
        if (!activeComponent) {
            setComponentsOpen(!isComponentsOpen);
            setActiveComponent(Component);
            setComponentToRender(render);
        } else {
            if (activeComponent === Component) {
                setComponentsOpen(!isComponentsOpen);
            } else {
                setActiveComponent(Component);
                setComponentToRender(render);
            }
        }
    };

    // Function to increment the current month
    const incrementMonth = () => {
        setCurrentMonth(moment(currentMonthMoment).add(1, 'months'))
    }

    // Function to decrement the current month
    const decrementMonth = () => {
        setCurrentMonth(moment(currentMonthMoment).subtract(1, 'months'))
    }
    const apicall = () => {
    axios.get('http://localhost:5000').then(() => {
    console.log("test!.")
    })
    }
    return (
        <>
            <Navbar
                toggleDashboard={toggleDashboard}
                currentMonthMoment={currentMonthMoment}
                incrementMonth={incrementMonth}
                decrementMonth={decrementMonth}
                settingView={setView}
            />
            <div className='container'>
                <section className={isDashboardOpen ? "dashboard" : "dashboard active"} id="dashboard">
                    <Dashboard />
                </section>
                <main className="main" id="main">
    <button onClick={apicall}> click me </button>
                    <Routes>
                        <Route path="/" element={
                            <Home
                                currentMonthMoment={currentMonthMoment}
                                view={currentView}
                            />
                        } />
                        <Route path="/project" element={<Project />} />
                        <Route path="/profile" element={<Profile />} />
                    </Routes>
                </main>
                <section className={isRightboardOpen ? "rightboard" : "rightboard active"} id="rightboard">
                    <Rightboard
                        toggleRightboard={toggleRightboard}
                        toggleComponents={toggleComponents}
                    />
                </section>
                <section className={isComponentsOpen ? "components" : "components active"}>
                    <Routes>
                        <Route path="/" element={componentToRender} />
                        <Route path="/project" element={componentToRender} />
                    </Routes>
                </section>
            </div>
        </>
    );
}

export default App;
