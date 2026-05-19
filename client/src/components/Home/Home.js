 import Gallery from "../Gallery/Gallery";
import "./Home.css";

const Home = ({
  images,
  search,
  setSelectedImage,
  likeImage,
  saveImage,
  downloadImage,
  savedImages,
}) => {
  return (
    <div className="home-container">
      <h2 className="home-title">Share Your Vision With The World</h2>
<p>Step into a world filled with creativity, inspiration, and beautiful moments captured through images.
   Discover stunning visuals, share your favorite memories, and explore endless stories from different perspectives.
    Every picture reflects emotion, imagination, and artistry, creating a space where ideas come alive and every moment feels meaningful,
     vibrant, and unforgettable.
</p>
<pre><i> "Step Into the Next Generation Gallery —
Where Pixels Meet Perfection."</i></pre>
      <Gallery
        images={images}
        search={search}
        setSelectedImage={setSelectedImage}
        likeImage={likeImage}
        saveImage={saveImage}
        downloadImage={downloadImage}
        savedImages={savedImages}
      />
    </div>
  );
};

export default Home;