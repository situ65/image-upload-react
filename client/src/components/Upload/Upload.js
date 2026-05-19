 import React, { useState } from "react";
import "./Upload.css";

const Upload = ({ addImage }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [username, setUsername] = useState("");
  const [file, setFile] = useState(null);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
    }
  };

  const handleUpload = () => {
    if (!title || !description || !username || !file) return;

    const imageUrl = URL.createObjectURL(file);

    const newImage = {
      id: Date.now(),
      title,
      description,
      username,
      url: imageUrl,
      likes: 0,
      createdAt: new Date().toISOString(),
    };

    addImage(newImage);

    // reset form
    setTitle("");
    setDescription("");
    setUsername("");
    setFile(null);

    // reset file input manually if needed
    document.getElementById("fileInput").value = "";
  };

  return (
    <div className="upload-container">
      <h2>Upload Image</h2>

      <input
        type="text"
        placeholder="Your name"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <input
        type="text"
        placeholder="Image title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Image description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <input
        id="fileInput"
        type="file"
        accept="image/*"
        onChange={handleFileChange}
      />

      <button onClick={handleUpload}>Upload</button>
    </div>
  );
};

export default Upload;