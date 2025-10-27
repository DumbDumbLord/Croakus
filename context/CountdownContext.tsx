import React, { createContext, useContext, useState, useEffect } from 'react';
import { eventBus } from '../utils/eventBus';

const CountdownContext = createContext({
  resetSignal: 0,
  resetCountdown: () => { },
});

export const CountdownProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [resetSignal, setResetSignal] = useState(0);

  const resetCountdown = () => setResetSignal(prev => prev + 1);

  useEffect(() => {
    eventBus.on('resetCountdown', resetCountdown);
    return () => {
      eventBus.off('resetCountdown', resetCountdown);
    };
  }, []);

  return (
    <CountdownContext.Provider value={{ resetSignal, resetCountdown }}>
      {children}
    </CountdownContext.Provider>
  );
};

export const useCountdownController = () => useContext(CountdownContext);
