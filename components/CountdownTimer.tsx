import { useState, useEffect } from 'react';

const useCountdown = (initialSeconds: number) => {
    const [secondsLeft, setSecondsLeft] = useState(initialSeconds);

    useEffect(() => {
        // Exit early if the countdown is finished
        if (secondsLeft <= 0) {
            return;
        }

        // Set up the interval
        const intervalId = setInterval(() => {
            setSecondsLeft(prevSeconds => prevSeconds - 1);
        }, 1000);

        // Clean up the interval when the component unmounts or secondsLeft changes
        return () => clearInterval(intervalId);
    }, [secondsLeft]); // Rerun the effect if secondsLeft changes

    return secondsLeft;
};

export default useCountdown;