import React from "react";

const ImageModal = ({ selected, onClose }) => {
  if (!selected) return null;

  return (
    <div className="modal" onClick={onClose}>
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        <img src={selected.url} alt={selected.title} />
        <h2>{selected.title}</h2>
        <p>{selected.description}</p>

        <button className="close-btn" onClick={onClose}>
          ❌ Close
        </button>
      </div>
    </div>
  );
};

export default ImageModal;