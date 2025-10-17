import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./프로젝트.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
