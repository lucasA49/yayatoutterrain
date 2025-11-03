// src/main.jsx
import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./App.css";

// === Point d'entrée React ===
createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* Le Router englobe toute ton App */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
