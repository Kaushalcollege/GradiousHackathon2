import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function PlayerJoin() {
  const [pin, setPin] = useState("");
  const [nickname, setNickname] = useState("");
  const navigate = useNavigate();

  const handleJoin = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:5000/api/join", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin, nickname }),
      });
      const data = await response.json();
      if (data.success) {
        alert("Joined successfully! Waiting for host...");
        // navigate('/player/waiting');
      } else {
        alert(data.error);
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="page-container">
      <div className="card">
        <h1 className="card-title">Join Quiz</h1>
        <form onSubmit={handleJoin}>
          <input
            type="text"
            className="input-field"
            placeholder="Enter 6-Digit PIN"
            value={pin}
            onChange={(e) => setPin(e.target.value)}
            required
          />
          <input
            type="text"
            className="input-field"
            placeholder="Enter Nickname"
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
            required
          />
          <button type="submit" className="btn-primary">
            Join Session
          </button>
        </form>
        <button className="btn-link" onClick={() => navigate("/host/create")}>
          Host a Quiz Instead?
        </button>
      </div>
    </div>
  );
}
