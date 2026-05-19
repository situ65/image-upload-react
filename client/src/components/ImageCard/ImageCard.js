 import { useState } from "react";
import "./ImageCard.css";

const ImageCard = ({
  image,
  setSelectedImage,
  likeImage,
  downloadImage,
  saveImage,
  savedImages,
}) => {

  const [expanded, setExpanded] = useState(false);

  const isSaved = savedImages?.some(
    (img) => img.id === image.id
  );

  const formattedDate = image.createdAt
    ? new Date(image.createdAt).toLocaleDateString()
    : "Unknown date";

  const description =
    image.description || "No description";

  const shortText =
    description.length > 80
      ? description.substring(0, 80) + "..."
      : description;

  return (
    <div className="card">

      {/* USER */}
      <div className="user-info">
        👤 <span>
          {image.username || "Unknown User"}
        </span>
      </div>

      {/* IMAGE */}
      <img
        src={image.url}
        alt={image.title}
        onClick={() => setSelectedImage(image)}
      />

      {/* INFO */}
      <div className="card-info">

        {/* TITLE */}
        <p className="title">
          {image.title}
        </p>

        {/* DESCRIPTION */}
        <p className="description">

          {expanded
            ? description
            : shortText}

          {description.length > 80 && (
            <span
              className="toggle-text"
              onClick={() =>
                setExpanded(!expanded)
              }
            >
              {expanded
                ? " less"
                : " more"}
            </span>
          )}

        </p>

        {/* BOTTOM SECTION */}
        <div className="bottom-section">

          {/* ACTIONS */}
          <div className="actions">

            <button
              onClick={() =>
                likeImage(image.id)
              }
            >
              ❤️ {image.likes}
            </button>

            <button
              onClick={() =>
                saveImage(image)
              }
            >
              {isSaved
                ? "⭐ Saved"
                : "☆ Save"}
            </button>

            <button
              onClick={() =>
                downloadImage(image)
              }
            >
              📥
            </button>

          </div>

          {/* DATE */}
          <div className="date-bottom">
            📅 {formattedDate}
          </div>

        </div>

      </div>
    </div>
  );
};

export default ImageCard;