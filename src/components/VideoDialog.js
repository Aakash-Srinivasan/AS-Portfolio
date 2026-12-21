import React, { useEffect, useRef } from "react";
import { FiX } from "react-icons/fi";

// Native <dialog> gives focus trapping, Escape-to-close, and a backdrop
// without a modal library. Loaded lazily, only once a demo is opened.
export default function VideoDialog({ video, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !video) return;
    if (typeof dialog.showModal === "function" && !dialog.open) {
      dialog.showModal();
    }
  }, [video]);

  if (!video) return null;

  const close = () => dialogRef.current && dialogRef.current.close();

  return (
    <dialog
      ref={dialogRef}
      className="video-dialog"
      aria-labelledby="video-dialog-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) close();
      }}
    >
      <div className="video-dialog__bar">
        <h2 id="video-dialog-title">{video.title}</h2>
        <button
          type="button"
          className="icon-btn"
          onClick={close}
          aria-label="Close video"
        >
          <FiX aria-hidden="true" />
        </button>
      </div>
      <video
        className="video-dialog__video"
        src={video.src}
        controls
        autoPlay
        playsInline
        preload="metadata"
      >
        Your browser does not support embedded video.
      </video>
    </dialog>
  );
}
