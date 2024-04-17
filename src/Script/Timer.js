// Language: JavaScript (React)
import { useState, useEffect } from "react";
import '../Style/timer.css'
// Function: This component represents a timer that alternates between work and break durations.
export function Timer() {
    // State variables
    const [workDuration, setWorkDuration] = useState(25);
    const [breakDuration, setBreakDuration] = useState(5);
    const [numBreaks, setNumBreaks] = useState(3);
    const [timer, setTimer] = useState(null);
    const [isWorking, setIsWorking] = useState(true);
    const [timeLeft, setTimeLeft] = useState(workDuration * 60);

    // Function to start the timer
    const startTimer = () => {
        setTimer(setInterval(() => {
            setTimeLeft((prevTime) => {
                if (prevTime > 0) {
                    return prevTime - 1;
                } else {
                    setIsWorking((prevIsWorking) => !prevIsWorking);
                    if (isWorking) {
                        return breakDuration * 60;
                    } else {
                        if (numBreaks === 0) {
                            clearInterval(timer);
                            return 0;
                        } else {
                            setNumBreaks((prevNumBreaks) => prevNumBreaks - 1);
                            return workDuration * 60;
                        }
                    }
                }
            });
        }, 1000));
    };

    // Function to stop the timer
    const stopTimer = () => {
        clearInterval(timer);
        setTimer(null);
    };

    // Effect to handle timer completion
    useEffect(() => {
        if (timeLeft === 0) {
            clearInterval(timer);
            setTimer(null);
        }
    }, [timeLeft, timer]); // Include timer as a dependency
    // Event handlers
    const handleStart = () => {
        startTimer();
    };

    const handleStop = () => {
        stopTimer();
    };

    const handleReset = () => {
        stopTimer();
        setTimeLeft(workDuration * 60);
        setIsWorking(true);
        setNumBreaks(3);
    };

    // Function to format time display
    const formatTime = (time) => {
        const minutes = Math.floor(time / 60);
        const seconds = time % 60;
        return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    };

    // Render
    return (
        <div className="timer-container">
            <h2 className="header">Timer</h2>
            {/* Input fields */}
            <div className="input-container">
                <label htmlFor="workDuration" className="label">Work Duration (minutes):</label>
                <input type="number" id="workDuration" value={workDuration} onChange={(e) => setWorkDuration(parseInt(e.target.value))} className="input" />
            </div>
            <div className="input-container">
                <label htmlFor="breakDuration" className="label">Break Duration (minutes):</label>
                <input type="number" id="breakDuration" value={breakDuration} onChange={(e) => setBreakDuration(parseInt(e.target.value))} className="input" />
            </div>
            <div className="input-container">
                <label htmlFor="numBreaks" className="label">Number of Breaks:</label>
                <input type="number" id="numBreaks" value={numBreaks} onChange={(e) => setNumBreaks(parseInt(e.target.value))} className="input" />
            </div>
            {/* Buttons */}
            <div className="button-container">
                <button onClick={handleStart} className="button">Start</button>
                <button onClick={handleStop} className="button">Stop</button>
                <button onClick={handleReset} className="button">Reset</button>
            </div>
            {/* Timer display */}
            <div className="timer-display">
                <p className="timer-status">{isWorking ? 'Work Time' : 'Break Time'}</p>
                <p className="timer">{formatTime(timeLeft)}</p>
            </div>
        </div>
    );
}

export default Timer;