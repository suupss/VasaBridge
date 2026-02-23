import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./UserDetails.css";

function UserDetails() {
  const [userDetails, setUserDetails] = useState(null);
  const [translationHistory, setTranslationHistory] = useState([]);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    navigate("/login");
  };

  useEffect(() => {
    const fetchUserDetails = async () => {
      try {
        const response = await fetch("http://localhost:8000/auth/users/me/", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("access")}`,
          },
        });

        if (!response.ok) {
          if (response.status === 401) {
            throw new Error("Unauthorized. Please log in.");
          }
          throw new Error("Failed to fetch user details");
        }

        const data = await response.json();
        setUserDetails(data);
      } catch (err) {
        setError(err.message);
      }
    };

    const fetchTranslationHistory = async () => {
      try {
        const response = await fetch(
          "http://localhost:8000/core/translationhistory/",
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${localStorage.getItem("access")}`,
            },
          }
        );

        if (!response.ok) {
          if (response.status === 401) {
            throw new Error("Unauthorized. Please log in.");
          }
          throw new Error("Failed to fetch translation history");
        }

        const data = await response.json();
        setTranslationHistory(data);
      } catch (err) {
        setError(err.message);
      }
    };

    fetchUserDetails();
    fetchTranslationHistory();
  }, []);

  return (
    <div className="second-container">
      <div className="navbar">
        <div className="navbar-left">
          <button onClick={() => navigate("/")}>Home</button>
          <button onClick={() => navigate("/second")}>Text Convert</button>
          <button onClick={() => navigate("/userdetails")}>Profile</button>
          <button onClick={() => navigate("/about")}>About this App</button>
        </div>

        <div className="navbar-right">
          <button onClick={handleLogout}>Logout</button>
        </div>
      </div>

      <div className="userdetails-container">
        <h2>User Details</h2>
        {error && <p className="error">{error}</p>}
        {userDetails ? (
          <div className="userdetails">
            <p><strong>Username:</strong> {userDetails.username}</p>
            <p><strong>Email:</strong> {userDetails.email}</p>
            <p><strong>First Name:</strong> {userDetails.first_name || "N/A"}</p>
            <p><strong>Last Name:</strong> {userDetails.last_name || "N/A"}</p>
            <p><strong>Phone Number:</strong> {userDetails.phone_number || "N/A"}</p>
          </div>
        ) : (
          <p>Loading user details...</p>
        )}
      </div>

      <div className="translation-history-container">
        <h2>Translation History</h2>
        {translationHistory.length === 0 ? (
          <p>No translations found.</p>
        ) : (
          <ul className="translation-history-list">
            {translationHistory.map((translation, index) => (
              <li key={index} className="translation-item">
                <p>
                  <strong>Original:</strong> {translation.original_text}
                </p>
                <p>
                  <strong>Translated:</strong> {translation.translated_text}
                </p>
                <p>
                  <small>
                    <strong>Date:</strong> {new Date(translation.created_at).toLocaleString()}
                  </small>
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default UserDetails;
