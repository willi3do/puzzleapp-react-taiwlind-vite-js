// Small helper module for GameGrid
export const DIFFICULTIES = [
  { name: "Easy", gridSize: 2 },
  { name: "Medium", gridSize: 5 },
  { name: "Hard", gridSize: 8 },
];

export function createCells(size) {
  return Array.from({ length: size * size }, (_, i) => {
    const row = Math.floor(i / size);
    const col = i % size;
    const bgPos =
      size === 1
        ? "0% 0%"
        : `${(col / (size - 1)) * 100}% ${(row / (size - 1)) * 100}%`;

    return { id: i, text: String(i), bgPos };
  });
}

export function swapCells(arr, fromIndex, toIndex) {
  const next = arr.slice();
  const from = next[fromIndex];
  const to = next[toIndex];
  if (!from || !to) return next;

  next[toIndex] = { ...to, text: from.text, bgPos: from.bgPos };
  next[fromIndex] = { ...from, text: to.text, bgPos: to.bgPos };
  return next;
}
