import React from "react";
import { useNavigate } from "react-router-dom";

function About({setIsLoggedIn}) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userEmail");
    setIsLoggedIn(false);
    navigate('/')
  }
  return (
    <div>
      <h2>Welcome to the About Page</h2>
      <p>You can see this only after login.</p>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}

export default About;
