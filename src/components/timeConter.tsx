import React, { useState, useEffect } from "react";

const TimeCounter: React.FC = () => {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval); // cleanup on unmount
  }, []);

  // Convert seconds to mm:ss format
  const formatTime = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  return (
      <div className="p-1 p-1 border-1 bg-green-200 border-green-400 text-green-600 rounded-lg">{formatTime(seconds)}</div>
  );
};

export default TimeCounter;
