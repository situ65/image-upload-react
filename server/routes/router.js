 const express = require("express");
const router = express.Router();

const multer = require("multer");
const fs = require("fs");
const users = require("../model/userSchema");

// ================= CREATE UPLOAD FOLDER =================
const uploadDir = "./uploads";

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

// ================= MULTER CONFIG =================
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },

  filename: (req, file, cb) => {
    cb(null, `image-${Date.now()}-${file.originalname}`);
  },
});

const upload = multer({ storage });

// ================= UPLOAD IMAGE (POST) =================
router.post("/upload", upload.single("photo"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No image uploaded" });
    }

    const { fname, title, desc } = req.body;

    // create full image URL
    const imageUrl = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;

    const userdata = new users({
      fname,
      title: title || "Untitled",
      desc: desc || "Beautiful Image",
      likes: 0,
      comments: [],
      imgpath: imageUrl,
      date: new Date(),
    });

    await userdata.save();

    res.status(201).json({
      message: "Image uploaded successfully",
      data: userdata,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json(error);
  }
});

// ================= GET ALL DATA =================
router.get("/getdata", async (req, res) => {
  try {
    const data = await users.find().sort({ date: -1 });

    res.status(200).json(data);
  } catch (error) {
    console.log(error);
    res.status(500).json(error);
  }
});

// ================= DELETE IMAGE =================
router.delete("/:id", async (req, res) => {
  try {
    await users.findByIdAndDelete(req.params.id);

    res.status(200).json({ message: "Deleted successfully" });
  } catch (error) {
    console.log(error);
    res.status(500).json(error);
  }
});

// ================= LIKE IMAGE =================
router.put("/like/:id", async (req, res) => {
  try {
    const updated = await users.findByIdAndUpdate(
      req.params.id,
      { $inc: { likes: 1 } },
      { new: true }
    );

    res.status(200).json({ likes: updated.likes });
  } catch (error) {
    console.log(error);
    res.status(500).json(error);
  }
});

// ================= COMMENT IMAGE =================
router.post("/comment/:id", async (req, res) => {
  try {
    const { text, user } = req.body;

    if (!text) {
      return res.status(400).json({ message: "Comment cannot be empty" });
    }

    const updated = await users.findByIdAndUpdate(
      req.params.id,
      {
        $push: {
          comments: {
            text,
            user: user || "Anonymous",
            date: new Date(),
          },
        },
      },
      { new: true }
    );

    res.status(200).json(updated.comments);
  } catch (error) {
    console.log(error);
    res.status(500).json(error);
  }
});

// ================= SEARCH IMAGE =================
router.get("/search/:key", async (req, res) => {
  try {
    const key = req.params.key;

    const result = await users.find({
      $or: [
        { title: new RegExp(key, "i") },
        { fname: new RegExp(key, "i") },
      ],
    });

    res.status(200).json(result);
  } catch (error) {
    console.log(error);
    res.status(500).json(error);
  }
});

module.exports = router;