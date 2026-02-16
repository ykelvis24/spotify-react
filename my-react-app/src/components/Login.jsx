import React from 'react'
import "./Login.css"
import { FaGoogle, FaFacebook, FaApple, FaMobileAlt } from "react-icons/fa";
import logo from "../assets/spotify.png";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const handleContinue = (e) => {
    e.preventDefault();
    navigate("/main");
  };

  return (
    <div className="login">
      <div className="loginContainer">
        <img src={logo} alt="Spotify Logo" className="loginLogo" />

        <h2>Welcome back</h2>
        
        <input type="text" placeholder="Email or username" className="loginInput" required/>

        <button className="loginmainBtn" onClick={handleContinue}>Continue</button>

        <div className="Divider">or</div>

        <div className="altLogin">
          <button className="altBtn phone"><FaMobileAlt className="icon" />Continue with phone number</button>
          <button className="altBtn google"><FaGoogle className="icon" />Continue with Google</button>
          <button className="altBtn facebook"><FaFacebook className="icon" />Continue with Facebook</button>
          <button className="altBtn apple"><FaApple className="icon" />Continue with Apple</button>
        </div>

        <a href="#" className="forgot">Forgot your password?</a>

        <p className="signup">Don’t have an account? <a href="#">Sign up for Spotify</a></p>
      </div>
    </div>
  )
}

export default Login