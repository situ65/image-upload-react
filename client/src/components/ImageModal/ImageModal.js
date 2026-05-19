 import React from "react";
import "./ImageModal.css";

const ImageModal = ({ image, setSelectedImage }) => {
  if (!image) return null;

  const handleDownload = (img) => {
    const link = document.createElement("a");
    link.href = img.url;
    link.download = img.title || "image.jpg";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="modal-overlay" onClick={() => setSelectedImage(null)}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <img src={image.url} alt={image.title} />

        <h3>{image.title}</h3>

        <button onClick={() => handleDownload(image)}>
          📥 Download
        </button>
      </div>
    </div>
  );
};

export default ImageModal;