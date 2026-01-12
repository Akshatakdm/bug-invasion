import { useEffect, useState } from "react";
import Bug from "./Bug";
import "../styles/bugs.css";

const MAX_BUGS = 80;
const BUG_INTERVAL = 300;

function BugContainer({ isRunning, eraseMode }) {
  const [bugs, setBugs] = useState([]);

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setBugs(prev => {
        if (prev.length >= MAX_BUGS) return prev;

        return [
          ...prev,
          {
            id: Date.now() + Math.random(),
            x: Math.random() * 100,
            y: Math.random() * 100,
            speed: Math.random() * 4 + 3,
            size: Math.random() * 10 + 24
          }
        ];
      });
    }, BUG_INTERVAL);

    return () => clearInterval(interval);
  }, [isRunning]);

  const removeBug = (id) => {
    if (!eraseMode) return; // erase only when enabled
    setBugs(prev => prev.filter(bug => bug.id !== id));
  };

  return (
    <div className={`bug-area ${eraseMode ? "erase-mode" : ""}`}>
      {bugs.map(bug => (
        <Bug
          key={bug.id}
          {...bug}
          onErase={() => removeBug(bug.id)}
        />
      ))}
    </div>
  );
}

export default BugContainer;
