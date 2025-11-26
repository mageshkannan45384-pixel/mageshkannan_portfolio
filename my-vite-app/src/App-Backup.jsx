import React, { useState, Suspense, lazy } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import LoginForm from "./components/LoginForm/LoginForm";
import HeroImage from "./components/HeroImage/HeroImage";
// import Header from "./components/Header/Header";
// import Footer from "./components/Footer/Footer";
import HomePage from "./pages/HomePage";
import "./App.css";


// These files DO NOT EXIST in your ZIP, so I replaced them with safe placeholders
const About = () => <h2 style={{ textAlign: "center" }}>About Page</h2>;
const Support = () => <h2 style={{ textAlign: "center" }}>Support Page</h2>;

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("isLoggedIn") === "true"
  );

  return (
    <div className="app-container">
      {/* <div
        className="top-banner"
        style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
      >
        Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!{" "}
        <span className="shop-now">ShopNow</span>
      </div> */}

      {/* Suspense should wrap ONLY lazy components */}
      {/* <Header /> */}

      <main className="main-content-split">
        <HeroImage />

        <Suspense fallback={<div style={{ textAlign: "center" }}>Loading...</div>}>
          <Routes>
            <Route path="/" element={<LoginForm setIsLoggedIn={setIsLoggedIn} />} />

            <Route
              path="/homepage"
              element={
                isLoggedIn ? (
                  <HomePage setIsLoggedIn={setIsLoggedIn} />
                ) : (
                  <Navigate to="/support" replace />
                )
              }
            />

            {/* Placeholder Support */}
            <Route
              path="/support"
              element={!isLoggedIn ? <Support /> : <Navigate to="/about" replace />}
            />

            {/* Placeholder About */}
            <Route path="/about" element={<About />} />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </main>

      {/* <Footer /> */}
    </div>
  );
}

export default App;
