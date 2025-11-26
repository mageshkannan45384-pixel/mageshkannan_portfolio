import React, { useState } from 'react';
import styles from './LoginForm.module.css';
import { useNavigate } from "react-router-dom";
import axios from "axios";

function LoginForm({setIsLoggedIn}) {
  // console.log(setIsLoggedIn,'setIsLoggedIn');
  
  const [emailOrPhone, setEmailOrPhone] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState("");

  const navigate = useNavigate();


const handleSubmit = async (e) => {
  e.preventDefault();
  console.log("Attempting login:", { emailOrPhone, password });

  if (!emailOrPhone || !password) {
    setMessage("Please fill all fields");
    return;
  }

  try {
    // Axios POST request to backend
    const response = await axios.post("http://localhost:5000/api/login", {
      emailOrPhone,
      password,
    });

    console.log("Response:", response.data);

    if (response.data.success) {
      setMessage("Login successful ✅");
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userEmail", emailOrPhone);
      setIsLoggedIn(true);
      // navigate("/signup");
      navigate("/homepage");
    } else {
      setMessage("Invalid credentials ❌");
      navigate("/support");
    }
  } catch (error) {
    console.error("Login error:", error);
    if (error.response) {
      // Backend error (e.g., invalid credentials)
      setMessage(error.response.data.message || "Invalid Credentials ❌");
    } else {
      // Network error
      setMessage("Server not reachable ⚠️");
    }
    navigate("/support");
  }
};

  return (
    <div className={styles.loginFormWrapper}>
      <h2 className={styles.title}>Log in to Exclusive</h2>
      <p className={styles.subtitle}>Enter your details below</p>
      
      <form onSubmit={handleSubmit} className={styles.form}>
        <input
          type="text"
          placeholder="Email or Phone Number"
          value={emailOrPhone}
          onChange={(e) => setEmailOrPhone(e.target.value)}
          className={styles.inputField}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className={styles.inputField}
          required
        />
        
        <div className={styles.formActions}>
          <button type="submit" className={styles.loginButton}>
            Log In
          </button>
          <a href="/forgot-password" className={styles.forgotPasswordLink}>
            Forgot Password?
          </a>
        </div>
      </form>
      {message && <p className={styles.message}>{message}</p>}
    </div>
  );
}

export default LoginForm;