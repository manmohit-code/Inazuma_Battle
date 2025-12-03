import React, { useState } from "react";
import "./Login.css";
import { FaEye, FaEyeSlash } from "react-icons/fa";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();

    if (email === "" || password === "") {
      setError ("Please Fill All Fields going to Register page for testing");
     //window.location.href = "../registration";
      //setError("Please fill all fields.");
      //setError("/registration");
      return;
    }

    if (email === "admin@gmail.com" && password === "1234") {
      setError("Login Successful!");
    } else {
      /*setError("Invalid email or password.");*/
    }
  };

  return (
    <div className="login-bg">
      <div className="text-container">
      <h1 className="text-1"> Welcome To Inazuma Battle</h1>
       <h2 className="text-2"> Join the battle, win prizes, and become a champion </h2> 
        </div>
        
    <div className="login-container">
      <form className="login-box" onSubmit={handleLogin}>
            <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* Password Field with Eye Icon */}
        <div className="password-wrapper">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <span
            className="eye-icon"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </span>
        </div>

        <button type="submit" className="login-btn">
          Login
        </button>

        <p className="error">{error}</p>

        {/* Extra Actions */}
        <div className="extra-buttons">
          <button
            type="button"
            className="link-btn"
            onClick={() => alert("Create Account clicked")}
          >
            Create New Account
          </button>

          <button
            type="button"
            className="link-btn"
            onClick={() => alert("Password Reset clicked")}
          >
            Forgot Password?
          </button>
        </div>
      </form>
    </div>
    </div>
    
  );
}
