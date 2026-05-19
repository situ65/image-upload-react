 import React from "react";
import ImageCard from "../ImageCard/ImageCard";
import "./Gallery.css";

const Gallery = ({
  images,
  search,
  setSelectedImage,
  likeImage,
  saveImage,
  downloadImage,
}) => {
  const filtered = images.filter((img) =>
    img.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="gallery-container">
      <div className="gallery-grid">
        {filtered.map((img, index) => (
          <div
            key={img.id}
            className="gallery-item"
            style={{ animationDelay: `${index * 0.05}s` }}
          >
            <ImageCard
              image={img}
              setSelectedImage={setSelectedImage}
              likeImage={likeImage}
              saveImage={saveImage}
              downloadImage={downloadImage}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;