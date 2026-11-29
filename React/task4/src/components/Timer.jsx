import React, { useEffect, useRef, useState } from 'react';

export default function Timer({ inputRef }) {

    const [isRunning, setIsRunning] = useState(false);
    const intervalRef = useRef(null);
    const startTimer = () => {
        setIsRunning(true)
    }
    const stopTimer = () => {
        setIsRunning(false)
    }
    const [seconds, setSeconds] = useState(0)

    useEffect(() => {
        if (isRunning) {
            intervalRef.current = setInterval(() => {
                setSeconds(prev => prev + 1);
            }, 1000);
        }
        return () => {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
        }

    }, [isRunning]);

    const clickCount = useRef(0);
    const [totalClicks, setTotalClicks] = useState(null);

    const handleClick = () => {
        clickCount.current++;
    };

    const showTotal = () => {
        setTotalClicks(clickCount.current);
    };

    return <>
        <p>seconds: {seconds}</p>
        <button onClick={startTimer}>start</button>
        <button onClick={stopTimer}>stop</button>
        <button onClick={handleClick}>Click Me</button>
        <button onClick={showTotal}>Show Total Clicks</button>
        {totalClicks !== null && (
            <h2>Total Clicks: {totalClicks}</h2>
        )}
    </>
}