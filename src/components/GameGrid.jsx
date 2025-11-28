import { useCallback, useMemo, useRef, useState } from "react";
import { DIFFICULTIES, createCells, swapCells } from "./game/utils";
import Menu from "./game/Menu";
import Tile from "./game/Tile";

/*
 * GameGrid.jsx
 * - Orchestrator component: keeps state and uses small, focused presentational
 *   components located under `src/components/game/*` and shared helpers.
 */

export default function GameGrid() {
  // UI state
  const [showMenu, setShowMenu] = useState(true);
  const [gridSize, setGridSize] = useState(0);
  const [cells, setCells] = useState([]);
  const [hoverIndex, setHoverIndex] = useState(null);

  // mutable ref for the currently-dragged tile index
  const draggedIndex = useRef(null);

  // initialize a grid
  const handleStart = useCallback((size) => {
    setCells(createCells(size));
    setGridSize(size);
    setShowMenu(false);
  }, []);

  const handleDragStart = useCallback((e, index) => {
    draggedIndex.current = index;
    // dataTransfer required for some browsers to enable DnD
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", String(index));
  }, []);

  const handleDragEnd = useCallback(() => {
    draggedIndex.current = null;
    setHoverIndex(null);
  }, []);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  }, []);

  const handleDragEnter = useCallback((index) => {
    if (index !== draggedIndex.current) setHoverIndex(index);
  }, []);

  const handleDragLeave = useCallback((index) => {
    setHoverIndex((prev) => (prev === index ? null : prev));
  }, []);

  const handleDrop = useCallback((e, index) => {
    console.log("From:", draggedIndex.current);
    console.log("To:", index);

    e.preventDefault();
    const from = draggedIndex.current;
    const to = index;
    if (from === null || from === to) return;

    setCells((prev) => swapCells(prev, from, to));
    draggedIndex.current = null;
    setHoverIndex(null);
  }, []);

  // bundle handlers once to pass down easily
  const handlers = useMemo(
    () => ({
      onDragStart: handleDragStart,
      onDragEnd: handleDragEnd,
      onDragOver: handleDragOver,
      onDragEnter: handleDragEnter,
      onDragLeave: handleDragLeave,
      onDrop: handleDrop,
    }),
    [
      handleDragEnd,
      handleDragEnter,
      handleDragLeave,
      handleDragOver,
      handleDragStart,
      handleDrop,
    ]
  );

  return (
    <div className="min-h-screen min-w-screen w-[50%] h-[50%] flex flex-col justify-center place-items-center">
      {/* Header - placeholder for a future header element */}

      <main className="flex-1 flex items-center justify-center p-4">
        {showMenu ? (
          <Menu difficulties={DIFFICULTIES} onStart={handleStart} />
        ) : (
          <div className="flex flex-col items-center gap-4 w-full max-w-5xl px-4">
            <div className="flex justify-between items-center w-full px-2">
              <button
                className="px-3 py-2 rounded bg-sage-300 text-white hover:bg-sage-400 transition"
                onClick={() => setShowMenu(true)}
              >
                Back
              </button>

              <div className="text-xl text-sage-500 font-semibold">
                Grid: {gridSize} x {gridSize}
              </div>
            </div>

            <div
              id="gridContainer"
              className="w-full max-w-3xl aspect-square border-2 border-sage-300 rounded-lg overflow-hidden shadow-lg"
              style={{
                display: "grid",
                gridTemplateColumns: `repeat(${gridSize}, 1fr)`,
                gridTemplateRows: `repeat(${gridSize}, 1fr)`,
                gap: "2px",
              }}
            >
              {cells.map((cell, idx) => (
                <Tile
                  key={cell.id}
                  cell={cell}
                  idx={idx}
                  gridSize={gridSize}
                  isHover={hoverIndex === idx}
                  handlers={handlers}
                />
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
