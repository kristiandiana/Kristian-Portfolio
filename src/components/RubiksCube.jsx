import { useRef, useState } from "react";
import { CUBE_FACES, stickerPosition } from "../lib/rubiksCube.js";

const FACE_TRANSFORMS = {
  U: "rotateX(90deg) translateZ(calc(var(--cube-size) / 2))",
  R: "rotateY(90deg) translateZ(calc(var(--cube-size) / 2))",
  F: "translateZ(calc(var(--cube-size) / 2))",
  D: "rotateX(-90deg) translateZ(calc(var(--cube-size) / 2))",
  L: "rotateY(-90deg) translateZ(calc(var(--cube-size) / 2))",
  B: "rotateY(180deg) translateZ(calc(var(--cube-size) / 2))",
};

const INITIAL_ROTATION = { x: -24, y: -34, z: -3 };
const ROTATION_SENSITIVITY = 0.55;

const RubiksCube = ({ cube, progress, move, step }) => {
  const [rotation, setRotation] = useState(INITIAL_ROTATION);
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef(null);

  const handlePointerDown = (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    dragStart.current = {
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      rotation,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (event) => {
    const start = dragStart.current;
    if (!start || start.pointerId !== event.pointerId) return;

    setRotation({
      x: start.rotation.x - (event.clientY - start.y) * ROTATION_SENSITIVITY,
      y: start.rotation.y + (event.clientX - start.x) * ROTATION_SENSITIVITY,
      z: start.rotation.z,
    });
  };

  const stopDragging = (event) => {
    if (dragStart.current?.pointerId !== event.pointerId) return;
    dragStart.current = null;
    setIsDragging(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const handleLostPointerCapture = () => {
    dragStart.current = null;
    setIsDragging(false);
  };

  const handleKeyDown = (event) => {
    const keyRotations = {
      ArrowDown: { x: 12, y: 0 },
      ArrowLeft: { x: 0, y: -12 },
      ArrowRight: { x: 0, y: 12 },
      ArrowUp: { x: -12, y: 0 },
    };

    if (event.key === "Home") {
      event.preventDefault();
      setRotation(INITIAL_ROTATION);
      return;
    }

    const change = keyRotations[event.key];
    if (!change) return;
    event.preventDefault();
    setRotation((current) => ({
      ...current,
      x: current.x + change.x,
      y: current.y + change.y,
    }));
  };

  return (
    <div
      aria-describedby="cube-rotate-hint"
      aria-label={`Interactive Rubik's cube, ${progress} of 4 sections visited`}
      className={`cube-stage${isDragging ? " is-dragging" : ""}`}
      onKeyDown={handleKeyDown}
      onLostPointerCapture={handleLostPointerCapture}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={stopDragging}
      role="group"
      tabIndex={0}
    >
      <div
        className="cube-view"
        style={{
          transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) rotateZ(${rotation.z}deg)`,
        }}
      >
        {CUBE_FACES.flatMap(face => cube[face].map((color, i) => {
          const row = Math.floor(i / 3), col = i % 3;
          const axis = "RUF".indexOf(move?.[0]);
          const turning = stickerPosition(face, row, col)[axis] === 1;
          const angle = (move?.endsWith("'") ? -90 : 90) *
            (axis === 1 ? 1 : -1) * (move?.endsWith("2") ? 2 : 1);
          return (
            <div key={[step, face, i].join("-")} aria-hidden="true"
              className={turning ? "layer turning" : "layer"}
              style={turning ? { "--from": "rotate" + "XYZ"[axis] + "(" + angle + "deg)" } : undefined}>
              <span className={"tile tile-" + color}
                style={{ transform: FACE_TRANSFORMS[face] +
                  " translate(" + (col-1)*100 + "%," + (row-1)*100 + "%)" }}>
                {i === 4 && color === "U" && "KD"}
              </span>
            </div>
          );
        }))}
      </div>
    </div>
  );
};

export default RubiksCube;
