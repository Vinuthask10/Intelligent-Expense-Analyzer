"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

interface AppContextType {
  selectedDate: string;
  setSelectedDate: (date: string) => void;
  userName: string;
  setUserName: (name: string) => void;
  userEmail: string;
  setUserEmail: (email: string) => void;
  refreshUser: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0]);
  const [userName, setUserName] = useState("Vinutha S K");
  const [userEmail, setUserEmail] = useState("vinutha@example.com");

  const refreshUser = () => {
    const savedName = localStorage.getItem("userName");
    const savedEmail = localStorage.getItem("userEmail");
    if (savedName) setUserName(savedName);
    else setUserName("User");
    if (savedEmail) setUserEmail(savedEmail);
    else setUserEmail("user@example.com");
  };

  React.useEffect(() => {
    refreshUser();
  }, []);

  return (
    <AppContext.Provider value={{ selectedDate, setSelectedDate, userName, setUserName, userEmail, setUserEmail, refreshUser }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useAppContext must be used within an AppProvider");
  }
  return context;
}
