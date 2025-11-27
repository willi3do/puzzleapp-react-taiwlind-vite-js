export default function Tile({ cell, idx, gridSize, isHover, handlers }) {
  const { onDragStart, onDragEnd, onDragOver, onDragEnter, onDragLeave, onDrop } = handlers;

  return (
    <div
      key={cell.id}
      role="button"
      aria-label={`Tile ${cell.text}`}
      tabIndex={0}
      draggable
      onDragStart={(e) => onDragStart(e, idx)}
      onDragEnd={onDragEnd}
      onDragOver={onDragOver}
      onDragEnter={() => onDragEnter(idx)}
      onDragLeave={() => onDragLeave(idx)}
      onDrop={(e) => onDrop(e, idx)}
      className={`gridCell flex items-center justify-center select-none cursor-move transition-all duration-200 bg-center ${
        isHover ? "ring-2 ring-sage-400 scale-105 z-10" : ""
      }`}
      style={{
        backgroundImage: `url('/images/img/snake-python.jpg')`,
        backgroundSize: `${gridSize * 100}% ${gridSize * 100}%`,
        backgroundPosition: cell.bgPos,
        backgroundRepeat: "no-repeat",
      }}
    >
      <span className="bg-white/80 px-2 py-1 rounded text-xs font-bold text-sage-500">{cell.text}</span>
    </div>
  );
}
