"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

const DEV_MODE_KEY = "dev_mode_enabled";

interface DevModeContextType {
  isDevMode: boolean;
  toggleDevMode: () => void;
}

const DevModeContext = createContext<DevModeContextType | undefined>(undefined);

export const DevModeProvider = ({ children }: { children: ReactNode }) => {
  const [isDevMode, setIsDevMode] = useState(false);

  useEffect(() => {
    const storedValue = localStorage.getItem(DEV_MODE_KEY);
    setIsDevMode(storedValue === "true");
  }, []);

  const toggleDevMode = () => {
    setIsDevMode((prev) => {
      const newValue = !prev;
      localStorage.setItem(DEV_MODE_KEY, String(newValue));
      return newValue;
    });
  };

  return (
    <DevModeContext.Provider value={{ isDevMode, toggleDevMode }}>
      {children}
    </DevModeContext.Provider>
  );
};

export const useDevMode = () => {
  const context = useContext(DevModeContext);
  if (context === undefined) {
    throw new Error("useDevMode must be used within a DevModeProvider");
  }
  return context;
};
