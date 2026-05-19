 import { useEffect, useState } from "react";
import "./App.css";
import Home from "./components/Home/Home";
import ImageModal from "./components/ImageModal/ImageModal";
import Navbar from "./components/Navbar/Navbar";

import Login from "./components/Login/Login";
import Register from "./components/Register/Register";
import Upload from "./components/Upload/Upload";

const App = () => {
  const [search, setSearch] = useState("");
  const [selectedImage, setSelectedImage] = useState(null);

  const [page, setPage] = useState("home");
  const [user, setUser] = useState(null);

  // ✅ MAIN IMAGE STATE (FIXED)
  const [images, setImages] = useState([]);

  // ❤️ ⭐ 📥 states
  const [likedImages, setLikedImages] = useState([]);
  const [savedImages, setSavedImages] = useState([]);
  const [downloads, setDownloads] = useState([]);

   useEffect(() => {

    const liked =
      JSON.parse(localStorage.getItem("likedImages")) || [];

    const saved =
      JSON.parse(localStorage.getItem("savedImages")) || [];

    const downloaded =
      JSON.parse(localStorage.getItem("downloads")) || [];

    const storedUser =
      JSON.parse(localStorage.getItem("user"));

    if (storedUser) setUser(storedUser);

    setLikedImages(liked);
    setSavedImages(saved);
    setDownloads(downloaded);

    fetch("http://localhost:8005/getdata")
      .then((res) => res.json())
      .then((data) => {

        const formatted = data.map((img) => ({
          id: img._id,
          title: img.title,
          description: img.desc,
          username: img.fname,
          url: img.imgpath,
          likes: img.likes || 0,
          createdAt: img.date,
        }));

        setImages(formatted);

      })
      .catch((err) => console.log(err));

  }, []);

  // ===============================
  // 💾 LOAD FROM LOCAL STORAGE
  // ===============================
   

  // ===============================
  // ❤️ LIKE IMAGE (FIXED)
  // ===============================
  const likeImage = (id) => {
    setImages((prev) => {
      const updated = prev.map((img) =>
        img.id === id ? { ...img, likes: img.likes + 1 } : img
      );

      const liked = updated.find((img) => img.id === id);

      if (liked) {
        setLikedImages((prevLiked) => {
          const exists = prevLiked.find((img) => img.id === id);
          if (exists) return prevLiked;

          const newLiked = [liked, ...prevLiked];
          localStorage.setItem("likedImages", JSON.stringify(newLiked));
          return newLiked;
        });
      }

      return updated;
    });
  };

  // ===============================
  // ⭐ SAVE IMAGE
  // ===============================
  const saveImage = (image) => {
    if (!user) {
      alert("⚠️ Please login to save images");
      setPage("login");
      return;
    }

    setSavedImages((prev) => {
      const exists = prev.some((img) => img.id === image.id);

      let updated;

      if (exists) {
        updated = prev.filter((img) => img.id !== image.id);
      } else {
        updated = [image, ...prev];
      }

      localStorage.setItem("savedImages", JSON.stringify(updated));
      return updated;
    });
  };

  // ===============================
  // 📥 DOWNLOAD IMAGE
  // ===============================
  const downloadImage = (image) => {
    const link = document.createElement("a");
    link.href = image.url;
    link.download = image.title || "image.jpg";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setDownloads((prev) => {
      const exists = prev.find((img) => img.id === image.id);
      if (exists) return prev;

      const updated = [image, ...prev];
      localStorage.setItem("downloads", JSON.stringify(updated));
      return updated;
    });
  };

  // ===============================
  // 📤 ADD IMAGE (FIXED SAFE)
  // ===============================
  const addImage = (newImage) => {
    if (!newImage?.url || !newImage?.title) return;

    setImages((prev) => [newImage, ...prev]);
    setPage("home");
  };

  // ===============================
  // 🔐 LOGIN
  // ===============================
  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
    setPage("home");
  };

  // ===============================
  // 🚪 LOGOUT
  // ===============================
  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("user");
    setPage("home");
  };

  // ===============================
  // 🧭 PAGES
  // ===============================
  const renderPage = () => {
    switch (page) {
      case "home":
        return (
          <Home
            images={images}
            search={search}
            setSelectedImage={setSelectedImage}
            likeImage={likeImage}
            saveImage={saveImage}
            downloadImage={downloadImage}
            savedImages={savedImages}
          />
        );

      case "upload":
        return user ? (
          <Upload addImage={addImage} />
        ) : (
          <Login setUser={handleLogin} />
        );

      case "login":
        return <Login setUser={handleLogin} />;

      case "register":
        return <Register setUser={handleLogin} />;

      case "liked":
        return (
          <div className="page">
            <h2>❤️ Liked Images</h2>

            {likedImages.length === 0 ? (
              <p>No liked images</p>
            ) : (
              likedImages.map((img) => (
                <div key={img.id}>{img.title}</div>
              ))
            )}
          </div>
        );

       case "saved":
  return (
    <div className="saved-page">

      <h2 className="saved-title">⭐ Saved Images</h2>

      {!user ? (
        <div className="saved-empty">
          <h3>Please login to view saved images</h3>
          <button onClick={() => setPage("login")}>
            Login
          </button>
        </div>
      ) : savedImages.length === 0 ? (
        <p className="saved-empty">No saved images yet 💫</p>
      ) : (
        <div className="saved-grid">

          {savedImages.map((img) => {
            const formattedDate = img.createdAt
              ? new Date(img.createdAt).toLocaleDateString()
              : "Unknown date";

            return (
              <div key={img.id} className="saved-card">

                {/* IMAGE */}
                <img
                  src={img.url}
                  alt={img.title}
                  onClick={() => setSelectedImage(img)}
                />

                {/* INFO */}
                <div className="saved-info">

                  <h4>{img.title}</h4>

                  {/* 📅 DATE */}
                  <small className="saved-date">
                    📅 {formattedDate}
                  </small>

                  {/* ⭐ STATUS */}
                  <span className="saved-badge">⭐ Saved</span>

                  {/* ❌ REMOVE BUTTON */}
                  <button
                    className="remove-btn"
                    onClick={() => saveImage(img)}
                  >
                    Remove
                  </button>

                </div>
              </div>
            );
          })}

        </div>
      )}
    </div>
  );
      case "downloads":
        return (
          <div className="page">
            <h2>📥 Downloads</h2>

            {downloads.length === 0 ? (
              <p>No downloads yet</p>
            ) : (
              downloads.map((img) => (
                <div key={img.id}>{img.title}</div>
              ))
            )}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <>
      <Navbar
        setSearch={setSearch}
        user={user}
        setPage={setPage}
        onLogin={() => setPage("login")}
        onLogout={handleLogout}
      />

      {renderPage()}

      <ImageModal
        image={selectedImage}
        setSelectedImage={setSelectedImage}
      />
    </>
  );
};

export default App;