export default function Menu({ difficulties, onStart }) {
  return (
    <div id="menuContainer" className="flex flex-col items-center gap-6">
      <h1 className="text-4xl font-bold text-sage-500 p-4">Welcome to my Puzzle</h1>

      <div id="btnGroup" className="p-4 m-6 flex gap-3">
        {difficulties.map((d) => (
          <button
            key={d.name}
            onClick={() => onStart(d.gridSize)}
            className="px-4 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700 transition"
          >
            {d.name}
          </button>
        ))}
      </div>
    </div>
  );
}
