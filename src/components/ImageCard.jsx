import React, { useState } from "react";

const ImageCard = ({ image, onClick, liked, onLike }) => {
  const [loading, setLoading] = useState(true);

  return (
    <div className="card">
      {loading && <div className="loader"></div>}

      <img
        src={image.url}
        alt={image.title}
        onLoad={() => setLoading(false)}
        onClick={() => onClick(image)}
        style={{ display: loading ? "none" : "block" }}
      />

      <div className="card-content">
        <h3>{image.title}</h3>
        <p>{image.description}</p>

        <button className="like-btn" onClick={onLike}>
          {liked ? "❤️ Liked" : "🤍 Like"}
        </button>
      </div>
    </div>
  );
};

export default ImageCard;