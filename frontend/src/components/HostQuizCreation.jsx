import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function HostQuizCreation() {
  const [title, setTitle] = useState("");
  const navigate = useNavigate();

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:5000/api/quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title }),
      });
      const data = await response.json();
      if (data.success) {
        alert(`Quiz Created! Your Game PIN is: ${data.quiz.pin_code}`);
        // navigate('/host/waiting');
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="page-container">
      <div className="card" style={{ maxWidth: "600px" }}>
        <h1 className="card-title">Create New Quiz</h1>
        <form onSubmit={handleCreate}>
          <input
            type="text"
            className="input-field"
            placeholder="Quiz Title (e.g., Hackathon Trivia)"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          {/* Note: In a full version, you would add question inputs here */}
          <button type="submit" className="btn-primary">
            Generate Game PIN
          </button>
        </form>
        <button className="btn-link" onClick={() => navigate("/")}>
          Back to Join Page
        </button>
      </div>
    </div>
  );
}
