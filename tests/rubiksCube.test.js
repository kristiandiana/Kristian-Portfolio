import assert from "node:assert/strict";
import test from "node:test";
import {
  J_PERM_ALGORITHM,
  CUBE_FACES,
  applyAlgorithm,
  applyMove,
  createScrambledCube,
  createSolvedCube,
  invertAlgorithm,
  isSolved,
} from "../src/lib/rubiksCube.js";

test("each face turn followed by its inverse restores the cube", () => {
  const solvedCube = createSolvedCube();

  for (const face of CUBE_FACES) {
    const turnedCube = applyMove(solvedCube, face);
    const restoredCube = applyMove(turnedCube, `${face}'`);
    assert.deepEqual(restoredCube, solvedCube, `${face} inverse`);
  }
});

test("four quarter turns restore every face", () => {
  const solvedCube = createSolvedCube();

  for (const face of CUBE_FACES) {
    const turnedCube = applyAlgorithm(solvedCube, [
      face,
      face,
      face,
      face,
    ]);
    assert.deepEqual(turnedCube, solvedCube, `${face} four-turn cycle`);
  }
});

test("the J-perm solves the cube after its inverse scramble", () => {
  const scrambledCube = createScrambledCube();

  assert.equal(isSolved(scrambledCube), false);
  assert.deepEqual(
    applyAlgorithm(scrambledCube, J_PERM_ALGORITHM),
    createSolvedCube()
  );
});

test("the J-perm only permutes pieces and preserves every sticker color count", () => {
  const permutedCube = applyAlgorithm(createSolvedCube(), J_PERM_ALGORITHM);

  assert.equal(permutedCube.U.every((sticker) => sticker === "U"), true);
  assert.equal(permutedCube.D.every((sticker) => sticker === "D"), true);

  for (const face of CUBE_FACES) {
    const colorCount = Object.values(permutedCube)
      .flat()
      .filter((sticker) => sticker === face).length;
    assert.equal(colorCount, 9, `${face} sticker count`);
  }
});

test("each J-perm move advances the cube and the final move solves it", () => {
  const scrambledCube = createScrambledCube();
  let currentCube = scrambledCube;

  J_PERM_ALGORITHM.forEach((move, index) => {
    currentCube = applyMove(currentCube, move);
    assert.equal(
      isSolved(currentCube),
      index === J_PERM_ALGORITHM.length - 1,
      `move ${index + 1} solved state`
    );
  });
});

test("inverting an algorithm reverses and negates each move", () => {
  const algorithm = ["R", "U", "F'", "R2"];
  const inverse = invertAlgorithm(algorithm);
  const result = applyAlgorithm(
    applyAlgorithm(createSolvedCube(), algorithm),
    inverse
  );

  assert.deepEqual(inverse, ["R2", "F", "U'", "R'"]);
  assert.deepEqual(result, createSolvedCube());
});
