import React, { useState } from "react";
import CrewRoller from "./components/Crew-Roller";
import PopularityTracker from "./components/Popularity-Tracker";
import "./App.css";

export default function App() {
  const [scores, setScores] = useState({
    Luffy: 0,
    Zoro: 0,
    Nami: 0,
    Usopp: 0,
    Sanji: 0,
    Chopper: 0,
  });

  const handleRoll = (name) => {
    setScores((prev) => ({ ...prev, [name]: prev[name] + 1 }));
  };

  return (
    <div className="app-container">
      <h1>🌟 Cleaning the Going Merry 🌟</h1>
      <CrewRoller onRoll={handleRoll} />
      <PopularityTracker scores={scores} />
    </div>
  );
}
