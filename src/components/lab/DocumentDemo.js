import React, { useCallback, useEffect, useRef, useState } from "react";
import { applyHomography, computeHomography } from "./homography";

const PHOTO_W = 480;
const PHOTO_H = 600;
const OUT_W = 300;
const OUT_H = 400;

// Where the synthetic page actually sits in the synthetic photo.
const PAGE_CORNERS = [
  [70, 60],
  [420, 40],
  [450, 540],
  [40, 570],
];
const DEFAULT_CORNERS = [
  [110, 110],
  [370, 110],
  [370, 480],
  [110, 480],
];
const CORNER_NAMES = ["top left", "top right", "bottom right", "bottom left"];
const DOC_CORNERS = [
  [0, 0],
  [OUT_W - 1, 0],
  [OUT_W - 1, OUT_H - 1],
  [0, OUT_H - 1],
];
const FILTERS = [
  { id: "original", label: "Original" },
  { id: "grayscale", label: "Grayscale" },
  { id: "bw", label: "Black and white" },
  { id: "contrast", label: "High contrast" },
];

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

// Draws a flat, generic sample document (an invented invoice) on its own canvas.
function drawFlatDocument() {
  const canvas = document.createElement("canvas");
  canvas.width = OUT_W;
  canvas.height = OUT_H;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#fbfaf6";
  ctx.fillRect(0, 0, OUT_W, OUT_H);
  ctx.strokeStyle = "#2b2b33";
  ctx.lineWidth = 4;
  ctx.strokeRect(8, 8, OUT_W - 16, OUT_H - 16);

  ctx.fillStyle = "#1d1830";
  ctx.font = "bold 24px sans-serif";
  ctx.fillText("SAMPLE INVOICE", 22, 52);
  ctx.font = "13px sans-serif";
  ctx.fillText("Generated for demonstration only", 22, 74);

  ctx.fillStyle = "#6d28d9";
  ctx.fillRect(22, 92, OUT_W - 44, 4);

  ctx.fillStyle = "#3b3b46";
  for (let row = 0; row < 7; row += 1) {
    const y = 124 + row * 30;
    ctx.fillRect(22, y, 120, 8);
    ctx.fillRect(OUT_W - 90, y, 68, 8);
  }
  ctx.strokeStyle = "#8a8a95";
  ctx.lineWidth = 2;
  ctx.strokeRect(22, 126 + 7 * 30 - 6, OUT_W - 44, 44);
  ctx.fillStyle = "#1d1830";
  ctx.font = "bold 16px sans-serif";
  ctx.fillText("TOTAL", 34, 126 + 7 * 30 + 22);
  ctx.fillText("0000.00", OUT_W - 96, 126 + 7 * 30 + 22);
  return ctx.getImageData(0, 0, OUT_W, OUT_H);
}

function sample(data, width, height, x, y) {
  const x0 = clamp(Math.floor(x), 0, width - 1);
  const y0 = clamp(Math.floor(y), 0, height - 1);
  const x1 = clamp(x0 + 1, 0, width - 1);
  const y1 = clamp(y0 + 1, 0, height - 1);
  const fx = x - x0;
  const fy = y - y0;
  const out = [0, 0, 0];
  for (let channel = 0; channel < 3; channel += 1) {
    const top =
      data[(y0 * width + x0) * 4 + channel] * (1 - fx) +
      data[(y0 * width + x1) * 4 + channel] * fx;
    const bottom =
      data[(y1 * width + x0) * 4 + channel] * (1 - fx) +
      data[(y1 * width + x1) * 4 + channel] * fx;
    out[channel] = top * (1 - fy) + bottom * fy;
  }
  return out;
}

function applyFilter(filter, r, g, b) {
  if (filter === "original") return [r, g, b];
  const gray = 0.299 * r + 0.587 * g + 0.114 * b;
  if (filter === "grayscale") return [gray, gray, gray];
  if (filter === "bw") {
    const value = gray > 150 ? 255 : 0;
    return [value, value, value];
  }
  const boosted = clamp((gray - 128) * 1.7 + 128, 0, 255);
  return [boosted, boosted, boosted];
}

function buildPhoto(flat) {
  const toDoc = computeHomography(PAGE_CORNERS, DOC_CORNERS);
  const image = new ImageData(PHOTO_W, PHOTO_H);
  const out = image.data;

  for (let y = 0; y < PHOTO_H; y += 1) {
    for (let x = 0; x < PHOTO_W; x += 1) {
      const index = (y * PHOTO_W + x) * 4;
      const [u, v] = applyHomography(toDoc, x, y);
      let r;
      let g;
      let b;
      if (u >= 0 && u < OUT_W - 1 && v >= 0 && v < OUT_H - 1) {
        const [pr, pg, pb] = sample(flat.data, OUT_W, OUT_H, u, v);
        const light = 0.8 + 0.2 * (1 - x / PHOTO_W);
        r = pr * light;
        g = pg * light;
        b = pb * light;
      } else {
        const shade = 54 + ((x * 3 + y * 2) % 7);
        r = shade;
        g = shade - 6;
        b = shade + 8;
      }
      out[index] = r;
      out[index + 1] = g;
      out[index + 2] = b;
      out[index + 3] = 255;
    }
  }
  return image;
}

export default function DocumentDemo() {
  const photoCanvasRef = useRef(null);
  const resultCanvasRef = useRef(null);
  const stageRef = useRef(null);
  const photoDataRef = useRef(null);
  const dragRef = useRef(-1);

  const [ready, setReady] = useState(false);
  const [corners, setCorners] = useState(DEFAULT_CORNERS);
  const [filter, setFilter] = useState("original");

  useEffect(() => {
    const photo = buildPhoto(drawFlatDocument());
    photoDataRef.current = photo;
    photoCanvasRef.current.getContext("2d").putImageData(photo, 0, 0);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return undefined;
    const frame = requestAnimationFrame(() => {
      const photo = photoDataRef.current;
      const canvas = resultCanvasRef.current;
      if (!photo || !canvas) return;
      const toPhoto = computeHomography(DOC_CORNERS, corners);
      const ctx = canvas.getContext("2d");
      const result = ctx.createImageData(OUT_W, OUT_H);
      if (toPhoto) {
        for (let y = 0; y < OUT_H; y += 1) {
          for (let x = 0; x < OUT_W; x += 1) {
            const [sx, sy] = applyHomography(toPhoto, x, y);
            const [r, g, b] = sample(photo.data, PHOTO_W, PHOTO_H, sx, sy);
            const [fr, fg, fb] = applyFilter(filter, r, g, b);
            const index = (y * OUT_W + x) * 4;
            result.data[index] = fr;
            result.data[index + 1] = fg;
            result.data[index + 2] = fb;
            result.data[index + 3] = 255;
          }
        }
      }
      ctx.putImageData(result, 0, 0);
    });
    return () => cancelAnimationFrame(frame);
  }, [ready, corners, filter]);

  const moveCorner = useCallback((index, x, y) => {
    setCorners((current) =>
      current.map((corner, i) =>
        i === index
          ? [clamp(x, 0, PHOTO_W), clamp(y, 0, PHOTO_H)]
          : corner
      )
    );
  }, []);

  const onPointerDown = (index) => (event) => {
    dragRef.current = index;
    event.currentTarget.setPointerCapture(event.pointerId);
    event.preventDefault();
  };

  const onPointerMove = (event) => {
    const index = dragRef.current;
    if (index < 0 || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    moveCorner(
      index,
      ((event.clientX - rect.left) / rect.width) * PHOTO_W,
      ((event.clientY - rect.top) / rect.height) * PHOTO_H
    );
  };

  const onPointerUp = () => {
    dragRef.current = -1;
  };

  const onKeyDown = (index) => (event) => {
    const step = event.shiftKey ? 20 : 6;
    const deltas = {
      ArrowLeft: [-step, 0],
      ArrowRight: [step, 0],
      ArrowUp: [0, -step],
      ArrowDown: [0, step],
    };
    const delta = deltas[event.key];
    if (!delta) return;
    event.preventDefault();
    moveCorner(index, corners[index][0] + delta[0], corners[index][1] + delta[1]);
  };

  return (
    <div className="doc-demo">
      <div className="doc-demo__panels">
        <figure className="doc-demo__panel">
          <figcaption>1. Captured photo: drag the corners onto the page</figcaption>
          <div className="doc-demo__stage" ref={stageRef}>
            <canvas
              ref={photoCanvasRef}
              width={PHOTO_W}
              height={PHOTO_H}
              role="img"
              aria-label="A synthetic photo of a sample invoice lying at an angle on a desk"
            />
            <svg
              className="doc-demo__overlay"
              viewBox={`0 0 ${PHOTO_W} ${PHOTO_H}`}
              aria-hidden="true"
            >
              <polygon points={corners.map((c) => c.join(",")).join(" ")} />
            </svg>
            {corners.map((corner, index) => (
              <button
                key={CORNER_NAMES[index]}
                type="button"
                className="doc-demo__handle"
                style={{
                  left: `${(corner[0] / PHOTO_W) * 100}%`,
                  top: `${(corner[1] / PHOTO_H) * 100}%`,
                }}
                aria-label={`Move ${CORNER_NAMES[index]} corner. Use the arrow keys, or hold Shift for larger steps.`}
                onPointerDown={onPointerDown(index)}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                onPointerCancel={onPointerUp}
                onKeyDown={onKeyDown(index)}
              />
            ))}
          </div>
        </figure>

        <figure className="doc-demo__panel">
          <figcaption>2. Corrected page</figcaption>
          <canvas
            ref={resultCanvasRef}
            width={OUT_W}
            height={OUT_H}
            className="doc-demo__result"
            role="img"
            aria-label="The photographed page after perspective correction and the selected filter"
          />
        </figure>
      </div>

      <div className="demo-controls">
        <div className="demo-controls__group" role="group" aria-label="Filter">
          {FILTERS.map((item) => (
            <button
              key={item.id}
              type="button"
              className="chip"
              aria-pressed={filter === item.id}
              onClick={() => setFilter(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="demo-controls__group">
          <button
            type="button"
            className="btn btn--ghost"
            onClick={() => setCorners(PAGE_CORNERS)}
          >
            <span>Auto-fit corners</span>
          </button>
          <button
            type="button"
            className="btn btn--ghost"
            onClick={() => setCorners(DEFAULT_CORNERS)}
          >
            <span>Reset</span>
          </button>
        </div>
      </div>
    </div>
  );
}
