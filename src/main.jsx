import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// Fonts are installed with npm, so the site doesn't depend on Google's servers.
import "@fontsource-variable/inter";
import "@fontsource-variable/playfair-display";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
