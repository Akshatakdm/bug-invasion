export default function Controls({ eraseMode, toggleErase }) {
  return (
    <div className="controls">
      <button
        className={`erase-btn ${eraseMode ? "active" : ""}`}
        onClick={toggleErase}
      >
        🧹 {eraseMode ? "Stop Cleaning" : "Erase Bugs"}
      </button>
    </div>
  );
}
