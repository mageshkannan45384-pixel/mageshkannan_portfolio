import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
// import App from "./App";
import Portfolio from "./Portfolio";
// import WeatherApp from "./WeatherApp";
import "./index.css";
// import { ThemeProvider } from "./ThemeSwitcher/ThemeContext";
// import ThemeApp from "./ThemeSwitcher/ThemeApp";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {/* <BrowserRouter> */}
      {/* <App /> */}
      <Portfolio />
      {/* <WeatherApp /> */}
      {/* <ThemeProvider>
      <ThemeApp />
    </ThemeProvider> */}
    {/* </BrowserRouter> */}
  </React.StrictMode>
);

