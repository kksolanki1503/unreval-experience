"use client";
import { createContext, useContext, useState } from "react";

const StoreContext = createContext({});

const StoreProvider = ({ children }) => {
  const [bookingDetails, setBookingDetails] = useState({});

  return (
    <StoreContext.Provider value={{ bookingDetails, setBookingDetails }}>
      {children}
    </StoreContext.Provider>
  );
};

export { StoreProvider };

export const useStore = () => useContext(StoreContext);
