
"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';

interface PasscodeContextType {
  isUnlocked: boolean;
  isLocked: boolean;
  unlock: () => void;
  lock: () => void;
}

const PasscodeContext = createContext<PasscodeContextType | undefined>(undefined);

export const PasscodeProvider = ({ children }: { children: ReactNode }) => {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [isLocked, setIsLocked] = useState(false);

  useEffect(() => {
    // Check sessionStorage on mount to see if the user has already unlocked the app in this session.
    const unlockedInSession = sessionStorage.getItem('appUnlocked') === 'true';
    if (unlockedInSession) {
      setIsUnlocked(true);
      setIsLocked(false);
    }
  }, []);

  const unlock = useCallback(() => {
    sessionStorage.setItem('appUnlocked', 'true');
    setIsUnlocked(true);
    setIsLocked(false);
  }, []);

  const lock = useCallback(() => {
    // Only lock if the app isn't already permanently unlocked for the session
    if (!isUnlocked) {
      setIsLocked(true);
    }
  }, [isUnlocked]);


  return (
    <PasscodeContext.Provider value={{ isUnlocked, isLocked, unlock, lock }}>
      {children}
    </PasscodeContext.Provider>
  );
};

export const usePasscode = () => {
  const context = useContext(PasscodeContext);
  if (context === undefined) {
    throw new Error('usePasscode must be used within a PasscodeProvider');
  }
  return context;
};
