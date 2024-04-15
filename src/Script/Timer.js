// Language: JavaScript (React)
import { useState, useEffect } from "react";

// Function: This component represents a timer that alternates between work and break durations.
export function Timer() {
  const [workDuration, setWorkDuration] = useState(25); // Default work duration in minutes
  const [breakDuration, setBreakDuration] = useState(5); // Default break duration in minutes
  const [numBreaks, setNumBreaks] = useState(3); // Default number of breaks
  const [timer, setTimer] = useState(null);
  const [isWorking, setIsWorking] = useState(true);
  const [timeLeft, setTimeLeft] = useState(workDuration * 60); // Convert minutes to seconds

  // Function to start the timer
  const startTimer = () => {
      setTimer(setInterval(() => {
          setTimeLeft((prevTime) => {
              if (prevTime > 0) {
                  return prevTime - 1;
              } else {
                  // Switch between work time and break time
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
  }, [timeLeft]);

  // Function to handle start button click
  const handleStart = () => {
      startTimer();
  };

  // Function to handle stop button click
  const handleStop = () => {
      stopTimer();
  };

  // Function to handle reset button click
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

  return (
      <div>
          <h2>Timer</h2>
          <div>
              <label htmlFor="workDuration">Work Duration (minutes):</label>
              <input type="number" id="workDuration" value={workDuration} onChange={(e) => setWorkDuration(parseInt(e.target.value))} />
          </div>
          <div>
              <label htmlFor="breakDuration">Break Duration (minutes):</label>
              <input type="number" id="breakDuration" value={breakDuration} onChange={(e) => setBreakDuration(parseInt(e.target.value))} />
          </div>
          <div>
              <label htmlFor="numBreaks">Number of Breaks:</label>
              <input type="number" id="numBreaks" value={numBreaks} onChange={(e) => setNumBreaks(parseInt(e.target.value))} />
          </div>
          <div>
              <button onClick={handleStart}>Start</button>
              <button onClick={handleStop}>Stop</button>
              <button onClick={handleReset}>Reset</button>
          </div>
          <div>
              <p>{isWorking ? 'Work Time' : 'Break Time'}</p>
              <p>{formatTime(timeLeft)}</p>
          </div>
      </div>
  );
}

export default Timer;