import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import HomePage from "./HomePage.jsx";
import "./styles.css";

const isDashboardRoute = /^\/dashboard\/?$/.test(window.location.pathname);

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {isDashboardRoute ? <App /> : <HomePage />}
  </React.StrictMode>,
);
