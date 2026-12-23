import React, { createContext, useContext } from "react";
import useTracker from "../hooks/useTracker";
const FitnessContext = createContext(null);
export function FitnessProvider({ children }) {
  const tracker = useTracker();
  return (
    <FitnessContext.Provider value={tracker}>
      {children}
    </FitnessContext.Provider>
  );
}
export function useFitness() {
  return useContext(FitnessContext);
}
