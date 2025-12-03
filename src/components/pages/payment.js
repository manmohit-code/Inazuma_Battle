import React from "react";
import "./payment.css";

export default function Payment() {
  const teamData = JSON.parse(localStorage.getItem("teamData")) || [];

  return (
    <div className="pay-container">
      <h2>Payment Page</h2>

      <div className="team-summary">
        {teamData.map((p, i) => (
          <p key={i}>
            <strong>Player {i + 1}:</strong> {p.name} — {p.id}
          </p>
        ))}
      </div>

      <button className="pay-btn">Proceed to Pay</button>
    </div>
  );
}
