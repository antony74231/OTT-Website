import React, { useState } from "react";
import './spinwheel.css'

const SpinWheel = () => {
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [result, setResult] = useState(null);

  const handleSpin = () => {
    if (isSpinning) return;
    setIsSpinning(true);
    setResult(null);

    const randomDegree = Math.floor(Math.random() * 360);
    const totalRotation = 360 * 5 + randomDegree; // spin 5 times + random stop
    setRotation(totalRotation);

    // Determine the result after animation
    setTimeout(() => {
      const normalized = randomDegree % 360;
      const segment = Math.ceil(normalized / 60) || 6; // 6 segments (60° each)
      setResult(segment);
      setIsSpinning(false);
    }, 4000); // same as animation duration
  };

  return (
    <div className="wrapper">
      <div className="container1">
        <div
          className="wheel"
          style={{ transform: `rotate(${rotation}deg)` }}
        ></div>
        <button className="spin-btn" onClick={handleSpin} disabled={isSpinning}>
          {isSpinning ? "Spinning..." : "Spin"}
        </button>
        <div className="arrow"></div>
      </div>

      <div className="final-value">
        {result ? <p>Value: {result}</p> : <p>Click to Spin</p>}
      </div>
    </div>
  );
};

export default SpinWheel;
