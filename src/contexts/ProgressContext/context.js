import { createContext, useContext } from "react";

export const ProgressContext = createContext(null);

export function useProgress() {
  const progress = useContext(ProgressContext);
  if (!progress) throw new Error("useProgress must be used inside ProgressContextProvider");
  return progress;
}
