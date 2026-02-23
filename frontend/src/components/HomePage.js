import React from "react";
import { useNavigate } from "react-router-dom";
import "./HomePage.css";

const HomePage = () => {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate("/second");
  };

  return (
    <div className="home-page">
      <div className="text-section">
        <h1 className="app-title">VASABRIDGE</h1>
        <h2 className="app-subtitle">
        Convert and Pronounce Nepali effortlessly with advanced
          speech and text tools.
        </h2>
        <p className="app-description">
        Introducing our powerful Nepali Unicode conversion app, designed to simplify working 
        with Nepali text in the digital world. Whether you're converting traditional Nepali text to Unicode,
        typing in Nepali with ease, or sharing flawless content across platforms, this app has you covered.
        With features like fast and accurate text conversion, seamless compatibility, and user-friendly 
        functionality, it’s perfect for students, professionals, content creators, and anyone who loves Nepali. 
        Transform your text effortlessly and ensure accurate, beautifully formatted results every time!
        </p>
        <button className="get-started-button" onClick={handleGetStarted}>
          GET STARTED →
        </button>
      </div>
      <div className="auth-buttons">
        <a href="/login" className="auth-btn login-btn">
          Login
        </a>
        <a href="/register" className="auth-btn register-btn">
          Register
        </a>
      </div>
    </div>
  );
};

export default HomePage;
