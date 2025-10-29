import { useState, useEffect } from 'react';

const useCountdown = (initialSeconds: number) => {
    const [secondsLeft, setSecondsLeft] = useState(initialSeconds);

    useEffect(() => {
        if (secondsLeft <= 0) {
            return;
        }

        const intervalId = setInterval(() => {
            setSecondsLeft(prevSeconds => prevSeconds - 1);
        }, 1000);

        return () => clearInterval(intervalId);
    }, [secondsLeft]);

    return secondsLeft;
};

export default useCountdown;