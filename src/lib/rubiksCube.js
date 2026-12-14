export const J_PERM_GROUPS = [
  { title: "Meet Kristian", moves: ["R", "U", "R'"] },
  { title: "The work", moves: ["F'", "R", "U"] },
  { title: "The builds", moves: ["R'", "U'", "R'"] },
  { title: "Say hello", moves: ["F", "R2", "U'", "R'"] },
];

export const J_PERM_ALGORITHM = J_PERM_GROUPS.flatMap(({ moves }) => moves);
export const CUBE_FACES = ["U", "R", "F", "D", "L", "B"];

const FACE_GEOMETRY = {
  U: { normal: [0, 1, 0], right: [1, 0, 0], down: [0, 0, 1] },
  R: { normal: [1, 0, 0], right: [0, 0, -1], down: [0, -1, 0] },
  F: { normal: [0, 0, 1], right: [1, 0, 0], down: [0, -1, 0] },
  D: { normal: [0, -1, 0], right: [1, 0, 0], down: [0, 0, -1] },
  L: { normal: [-1, 0, 0], right: [0, 0, 1], down: [0, -1, 0] },
  B: { normal: [0, 0, -1], right: [-1, 0, 0], down: [0, -1, 0] },
};

const dot = (left, right) =>
  left.reduce((total, value, index) => total + value * right[index], 0);

const addScaled = (vector, direction, scale) =>
  vector.map((value, index) => value + direction[index] * scale);

const rotateQuarter = (vector, axis) => {
  const [x, y, z] = vector;

  if (axis === 0) return [x, -z, y];
  if (axis === 1) return [z, y, -x];
  return [-y, x, z];
};

const rotateVector = (vector, axis, direction, quarterTurns) => {
  const turns = ((quarterTurns * direction) % 4 + 4) % 4;
  return Array.from({ length: turns }).reduce(
    (rotated) => rotateQuarter(rotated, axis),
    vector
  );
};

export const stickerPosition = (face, row, column) => {
  const { normal, right, down } = FACE_GEOMETRY[face];
  return addScaled(addScaled(normal, right, column - 1), down, row - 1);
};

const stickerAddress = (position, normal) => {
  const face = CUBE_FACES.find((candidate) =>
    FACE_GEOMETRY[candidate].normal.every(
      (coordinate, index) => coordinate === normal[index]
    )
  );

  if (!face) throw new Error("Cube move produced an invalid sticker normal.");

  const { normal: faceNormal, right, down } = FACE_GEOMETRY[face];
  const relativePosition = position.map(
    (coordinate, index) => coordinate - faceNormal[index]
  );
  const row = dot(relativePosition, down) + 1;
  const column = dot(relativePosition, right) + 1;

  if (row < 0 || row > 2 || column < 0 || column > 2) {
    throw new Error("Cube move produced an invalid sticker position.");
  }

  return { face, index: row * 3 + column };
};

const cloneCube = (cube) =>
  Object.fromEntries(
    CUBE_FACES.map((face) => [face, [...cube[face]]])
  );

const parseMove = (move) => {
  const match = /^([URFDLB])([2']?)$/.exec(move);
  if (!match) throw new Error(`Unsupported cube move: ${move}`);

  const [, face, modifier] = match;
  const axis = FACE_GEOMETRY[face].normal.findIndex(
    (coordinate) => coordinate !== 0
  );
  const direction = FACE_GEOMETRY[face].normal[axis];
  const quarterTurns = modifier === "2" ? -2 : modifier === "'" ? 1 : -1;

  return { face, axis, direction, quarterTurns };
};

export const createSolvedCube = () =>
  Object.fromEntries(CUBE_FACES.map((face) => [face, Array(9).fill(face)]));

export const invertAlgorithm = (algorithm) =>
  [...algorithm].reverse().map((move) => {
    const match = /^([URFDLB])([2']?)$/.exec(move);
    if (!match) throw new Error(`Unsupported cube move: ${move}`);
    const [, face, modifier] = match;
    if (modifier === "2") return move;
    return modifier === "'" ? face : `${face}'`;
  });

export const applyMove = (cube, move) => {
  const { face, axis, direction, quarterTurns } = parseMove(move);
  const result = cloneCube(cube);
  const affectedStickers = [];

  CUBE_FACES.forEach((sourceFace) => {
    for (let index = 0; index < 9; index += 1) {
      const row = Math.floor(index / 3);
      const column = index % 3;
      const position = stickerPosition(sourceFace, row, column);
      const normal = FACE_GEOMETRY[sourceFace].normal;

      if (dot(position, FACE_GEOMETRY[face].normal) !== 1) continue;

      affectedStickers.push({
        color: cube[sourceFace][index],
        index,
        normal,
        position,
        sourceFace,
      });
    }
  });

  affectedStickers.forEach(({ index, sourceFace }) => {
    result[sourceFace][index] = null;
  });

  affectedStickers.forEach(({ color, normal, position }) => {
    const nextPosition = rotateVector(position, axis, direction, quarterTurns);
    const nextNormal = rotateVector(normal, axis, direction, quarterTurns);
    const destination = stickerAddress(nextPosition, nextNormal);
    result[destination.face][destination.index] = color;
  });

  return result;
};

export const applyAlgorithm = (cube, algorithm) =>
  algorithm.reduce((result, move) => applyMove(result, move), cube);

export const createScrambledCube = () =>
  applyAlgorithm(createSolvedCube(), invertAlgorithm(J_PERM_ALGORITHM));

export const isSolved = (cube) =>
  CUBE_FACES.every((face) => cube[face].every((sticker) => sticker === face));
