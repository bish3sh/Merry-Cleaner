import React from "react";
import "./PopularityTracker.css";

export default function PopularityTracker({ scores }) {
  const total = Object.values(scores).reduce((a, b) => a + b, 0);

  return (
    <div className="tracker-container">
      <h2>Going Merry's Popular Cleaners</h2>
      {Object.entries(scores).map(([name, score]) => {
        const percentage = total ? (score / total) * 100 : 0;
        return (
          <div key={name} className="meter-row">
            <span className="crew-name">{name}</span>
            <div className="meter-bar">
              <div
                className="meter-fill"
                style={{ width: `${percentage}%` }}
              ></div>
            </div>
            <span className="score">{score}</span>
          </div>
        );
      })}
    </div>
  );
}
