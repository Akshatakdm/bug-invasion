import { useState } from "react";
import BugContainer from "./components/BugContainer";
import Controls from "./components/Controls";
import "./App.css";

function App() {
  const [isRunning, setIsRunning] = useState(false);
  const [showBugs, setShowBugs] = useState(false);
  const [eraseMode, setEraseMode] = useState(false);

  const toggleBugs = () => {
    setShowBugs(true);
    setIsRunning(prev => !prev);
  };

  const toggleErase = () => {
    setEraseMode(prev => !prev);
  };

  return (
    <div className="app">
      {!showBugs ? (
        <button className="start-btn" onClick={toggleBugs}>
          🐞 Create Bugs
        </button>
      ) : (
        <>
          {/* Controls */}
          <Controls
            eraseMode={eraseMode}
            toggleErase={toggleErase}
          />

          {/* Bugs */}
          <BugContainer
            isRunning={isRunning}
            eraseMode={eraseMode}
          />

          {/* Bottom Start / Stop */}
          <button className="bottom-btn" onClick={toggleBugs}>
            {isRunning ? "⛔ Stop Bugs" : "🐞 Start Bugs"}
          </button>
        </>
      )}
    </div>
  );
}

export default App;
