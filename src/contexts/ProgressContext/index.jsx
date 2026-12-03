import { useState } from "react";
import { ProgressContext } from "./context";

// Remembers which panel is open: "" (none), "cart" or "checkout".
export default function ProgressContextProvider({ children }) {
  const [progress, setProgress] = useState("");

  const value = {
    progress,
    showCart: () => setProgress("cart"),
    hideCart: () => setProgress(""),
    showCheckout: () => setProgress("checkout"),
    hideCheckout: () => setProgress(""),
  };

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}
