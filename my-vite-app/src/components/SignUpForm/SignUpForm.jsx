import React, { useState } from 'react';
// import './SignUpForm.module.css';
import styles from './SignUpForm.module.css';
import { useNavigate } from "react-router-dom";

const API_ENDPOINT = 'http://localhost:3000/api/register';

function SignUpForm({setIsLoggedIn}) {
  const [name, setName] = useState('');
  const [emailOrPhone, setEmailOrPhone] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false); // New state for loading indicator
  const navigate = useNavigate();


  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !emailOrPhone || !password) {
      setMessage("Please fill out your Name, Email/Phone, and Password.");
      return;
    }

    setIsLoading(true);

    try {
      // 2. API Call using fetch
      const response = await fetch('http://localhost:5000/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        // Send user data to the backend
        body: JSON.stringify({
          name: name,
          email: emailOrPhone, // Backend may expect 'email' or 'username'
          password: password,
        }),
      });

      // 3. Handle API Response
      if (response.ok) {
        // Success (Status code 200-299)
        const data = await response.json(); // If the backend returns user data/token
        
        setMessage("Account created successfully! ✅");
        
        // Save authentication status (e.g., store token in localStorage in a real app)
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("userEmail", emailOrPhone);
        
        setIsLoggedIn(true);
        
        // Redirect the user to the home page or a dashboard
        navigate("/"); 

      } else {
        // Failure (Status code 400s or 500s)
        const errorData = await response.json();
        
        // Display a specific error message from the backend if available
        const errorMessage = errorData.message || `Sign up failed. Status: ${response.status}`;
        setMessage(errorMessage + " ❌");
      }

    } catch (error) {
      // 4. Handle Network or unexpected errors
      console.error('Sign Up Error:', error);
      setMessage("A network error occurred. Please try again later. ⚠️");

    } finally {
      setIsLoading(false); // Stop loading regardless of outcome
    }
  };

  return (
    <div className={styles.signupFormWrapper}>
      <h2 className={styles.title}>Create an account</h2>
      <p className={styles.subtitle}>Enter your details below</p>
      <form onSubmit={handleSubmit} className={styles.form}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={styles.inputField}
          required
        />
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
          <button type="submit" className={styles.createAccButton}>
            Create Account
          </button>
        </div>
        <div className={styles.formActions}>
          <button type="submit" className={styles.signupButton}><a href="/create-password" className={styles.createPasswordLink}>
            Sign up with Google</a></button>
        </div>
        <div>Already have account?<a href="/login-password" className={styles.loginPasswordLink}>Log in</a></div>
      </form>
      {message && <p className={styles.message}>{message}</p>}
    </div>
  );
}

export default SignUpForm;