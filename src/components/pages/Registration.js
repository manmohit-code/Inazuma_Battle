import React, { useState } from "react";
import "./Registration.css";

export default function Registration() {
  const [mode, setMode] = useState("solo");
  const [players, setPlayers] = useState([{ name: "", id: "" }]);

  const handleModeChange = (value) => {
    setMode(value);

    if (value === "solo")
      setPlayers([{ name: "", id: "" }]);

    if (value === "duo")
      setPlayers([
        { name: "", id: "" },
        { name: "", id: "" },
      ]);

    if (value === "squad")
      setPlayers([
        { name: "", id: "" },
        { name: "", id: "" },
        { name: "", id: "" },
        { name: "", id: "" },
      ]);
  };

  const handleInputChange = (index, field, value) => {
    const updated = [...players];
    updated[index][field] = value;
    setPlayers(updated);
  };

  const handleConfirm = () => {
    localStorage.setItem("teamData", JSON.stringify(players));
    window.location.href = "/payment"; // redirect
  };

  return (
    <div className="login-bg">
      
    <div className="reg-container">
      <h2>Player Registration</h2>
      <p>note for duo vs squad or solo vs squad fill NA </p>

      <select 
        className="mode-select"
        value={mode}
        onChange={(e) => handleModeChange(e.target.value)}
      >
        <option value="solo">Solo</option>
        <option value="duo">Duo</option>
        <option value="squad">Squad</option>
      </select>

      <div className="players-box">
        {players.map((player, index) => (
          <div className="player-card" key={index}>
            <h3>Player {index + 1}</h3>

            <input
              type="text"
              placeholder="Player Name"
              value={player.name}
              onChange={(e) =>
                handleInputChange(index, "name", e.target.value)
              }
            />

            <input
              type="text"
              placeholder="BGMI ID"
              value={player.id}
              onChange={(e) =>
                handleInputChange(index, "id", e.target.value)
              }
            />
          </div>
        ))}
      </div>

      <button className="confirm-btn" onClick={handleConfirm}>
        Confirm & Continue to Payment
      </button>
    </div>
    </div>
  );
}
