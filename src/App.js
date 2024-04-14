import React, { useState } from 'react';
//import axios from 'axios';
import { Route, Routes } from "react-router-dom"
import Navbar from './board/NavBar';
import Home from './pages/Home';
import Dashboard from './board/dashboard';
import Rightboard from './board/rightboard';
import Project from './pages/Project';
import Profile from './pages/Profile';
import About from './pages/About';
import moment from 'moment';

function App() {
    const [openDashboard, setDashboard] = useState(true);
    const [openRightboard, setRightBoard] = useState(true);
    const [openComponents, setComponents] = useState(true);
    const [whichComponents, setWhich] = useState("");
    const [render, setComponentRender] = useState("");
    const [view, setView] = useState("");

    const settingView = (view) =>{
        setView(view);
    }
    const toggleDashboard = () => {
        setDashboard(!openDashboard);
    };

    const toggleRightboard = () => {
        setRightBoard(!openRightboard);
        if (!openComponents) {
            setComponents(!openComponents)
        }
    };

    const toggleComponents = (Component, render) => {
        if (!whichComponents) {
            setComponents(!openComponents);
            setWhich(Component); // Make sure Component is the actual function reference
            setComponentRender(render)
        } else {
            if (whichComponents === Component) {
                setComponents(!openComponents);
            } else {
                setWhich(Component);
                setComponentRender(render)
            }
        }
    };

    const today = moment();

    const [currentMonthMoment, setCurrentMonth] = useState(today);

    const incrementMonth = () => {
        setCurrentMonth(moment(currentMonthMoment).add(1, 'months'))
    }

    const decrementMonth = () => {
        setCurrentMonth(moment(currentMonthMoment).subtract(1, 'months'))
    }

    return (
        <>
            <Navbar
                toggleDashboard={toggleDashboard}
                currentMonthMoment={currentMonthMoment}
                incrementMonth={incrementMonth}
                decrementMonth={decrementMonth}
                settingView = {settingView}
            />
            <div className='container'>
                <section className={openDashboard ? "dashboard" : "dashboard active"} id="dashboard">
                    <Dashboard />
                </section>
                <main className="main" id="main">
                    <Routes>
                        <Route path="/" element={
                            <Home
                                currentMonthMoment={currentMonthMoment}
                                view={view}
                            />
                        } />
                        <Route path="/about" element={<About />} />
                        <Route path="/project" element={<Project />} />
                        <Route path="/profile" element={<Profile />} />
                    </Routes>
                </main>
                <section className={openRightboard ? "rightboard" : "rightboard active"} id="rightboard">
                    <Rightboard
                        toggleRightboard={toggleRightboard}
                        toggleComponents={toggleComponents}
                    />
                </section>
                <section className={openComponents ? "components" : "components active"}>
                    <Routes>
                        <Route path="/" element={render} />
                        <Route path="/project" element={render} />
                    </Routes>
                </section>
            </div>
        </>
    );

    //const apicall = () => {
    //axios.get('http://localhost:5000').then(() => {
    //console.log("test!.")
    //})
    //}
    //return (
    //<div className="App">
    //<header className="App-header">
    //<button onClick={apicall}> click me </button>
    //</header>
    //</div>
    //);
}

export default App;
