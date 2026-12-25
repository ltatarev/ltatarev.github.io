// The case on the page: cozy-1-01, "A Quiet Tea", copied from the app
// (src/modules/puzzle/content/cozy/cozy-1-01.json). Positions are [row, column], from 0.
export const CASE = {
  size: 4,
  rooms: ['PGGG', 'PLGK', 'PLLK', 'PPKK'],
  roomNames: { P: 'Parlour', G: 'Garden', L: 'Library', K: 'Kitchen' },
  furniture: [
    { r: 0, c: 3, object: 'plant' },
    { r: 2, c: 1, object: 'bookshelf' },
    { r: 3, c: 0, object: 'piano' },
    { r: 3, c: 3, object: 'table' },
  ],
  suspects: [
    {
      id: 'mabel',
      name: 'Mabel',
      token: 'M',
      role: 'Bookshop owner',
      clue: ['Mabel was ', { key: 'in the garden' }, '.'],
      plain: 'Mabel was in the garden.',
      fits: (r, c, k) => k.rooms[r][c] === 'G',
      miss: (room) => `That square is in the ${room}.`,
    },
    {
      id: 'felix',
      name: 'Felix',
      token: 'F',
      role: 'Antiques dealer',
      clue: ['Felix was ', { key: 'in the kitchen' }, '.'],
      plain: 'Felix was in the kitchen.',
      fits: (r, c, k) => k.rooms[r][c] === 'K',
      miss: (room) => `That square is in the ${room}.`,
    },
    {
      id: 'agnes',
      name: 'Agnes',
      token: 'A',
      role: 'Librarian',
      clue: ['Agnes was in one of the ', { key: 'four corners of the house' }, '.'],
      plain: 'Agnes was in one of the four corners of the house.',
      fits: (r, c, k) => (r === 0 || r === k.size - 1) && (c === 0 || c === k.size - 1),
      miss: () => 'That square is not a corner.',
    },
  ],
  solution: { mabel: [1, 2], felix: [2, 3], agnes: [0, 0] },
  item: { r: 3, c: 1, object: 'muffin' },
  culprit: 'agnes',
  // The order a hint walks the case in, and what it says for each step.
  hints: {
    agnes:
      'Agnes was in one of the four corners of the house. Furniture stands in three of them. Only one square fits.',
    mabel: 'Mabel was in the garden. The rows and columns already in use leave only one square.',
    felix: 'Felix was in the kitchen. The rows and columns already in use leave only one square.',
  },
  hintOrder: ['agnes', 'mabel', 'felix'],
};

// Why a suspect cannot stand on a square, or null when the square is fine.
// Pure, so the page and a test can both call it.
export function whyNot(k, placed, id, r, c) {
  const s = k.suspects.find((x) => x.id === id);
  const f = k.furniture.find((x) => x.r === r && x.c === c);
  if (f) return `The ${f.object} is on that square.`;
  for (const [other, pos] of Object.entries(placed)) {
    if (other === id || !pos) continue;
    const name = k.suspects.find((x) => x.id === other).name;
    if (pos[0] === r && pos[1] === c) return `${name} is on that square.`;
    if (pos[0] === r) return `${name} is already in that row.`;
    if (pos[1] === c) return `${name} is already in that column.`;
  }
  if (!s.fits(r, c, k)) return `${s.plain} ${s.miss(k.roomNames[k.rooms[r][c]].toLowerCase())}`;
  return null;
}
