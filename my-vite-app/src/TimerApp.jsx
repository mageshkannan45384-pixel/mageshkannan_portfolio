import React, { useState, useEffect } from "react";

function App() {
    const [seconds, setSeconds] = useState(0);
    const [minutes, setMinutes] = useState(0);
    const [hours, setHours] = useState(0);
    const [stop, setStop] = useState(false);

    useEffect(() => {
        if (stop) return; // pause timer
        const timer = setInterval(() => {
            setSeconds((prev) => {
                if (prev + 1 === 60) {
                    // turn seconds to 0, increment minutes
                    setMinutes((m) => {
                        if (m + 1 === 60) {
                            // turn minutes to 0, increment hours
                            setHours((h) => h + 1);
                            return 0;
                        }
                        return m + 1;
                    });
                    return 0;
                }
                return prev + 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [stop]);

    const handleClick = () => {
        setStop((prev) => !prev);
    };

    return (
        <div className="timer-app">
            <h1>Timer App</h1>
            <div>
                <div>
                    Hours {hours} | Minutes {minutes} | Seconds {seconds}
                </div>
                <button onClick={handleClick}>{stop ? "Start" : "Stop"}</button>
            </div>
        </div>
    );
}

export default App;