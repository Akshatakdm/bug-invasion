const Bug = ({ x, y, speed, onErase }) => {
  return (
    <div
      className="bug"
      onMouseMove={onErase} 
      style={{
        left: `${x}%`,
        top: `${y}%`,
        animationDuration: `${speed}s`
      }}
    >
      🐞
    </div>
  );
};

export default Bug;
