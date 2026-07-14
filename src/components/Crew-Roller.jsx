import React, { useState } from "react";
import "./CrewRoller.css";

const crewMembers = [
  { name: "Luffy", color: "#ff6b6b" },
  { name: "Zoro", color: "#4ecdc4" },
  { name: "Nami", color: "#ffe66d" },
  { name: "Usopp", color: "#ff9f1c" },
  { name: "Sanji", color: "#1a535c" },
  { name: "Chopper", color: "#ffcad4" },
];

export default function CrewRoller({ onRoll }) {
  const [rolledCrew, setRolledCrew] = useState(null);

  const rollCrew = () => {
    const randomCrew = crewMembers[Math.floor(Math.random() * crewMembers.length)];
    setRolledCrew(randomCrew);
    onRoll(randomCrew.name);
  };

  return (
    <div className="roller-container">
      <h2>Who is cleaning the Going Merry this time?</h2>
      <button className="roll-btn" onClick={rollCrew}>Choose Randomly!</button>
      {rolledCrew && (
        <div className="rolled-display" style={{ backgroundColor: rolledCrew.color }}>
          <h3>{rolledCrew.name} is going to clean the Merry!</h3>
        </div>
      )}
    </div>
  );
}
