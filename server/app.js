 const express = require("express");
const app = express();

require("./db/conn");

const path = require("path");

const port = 8005;

const router = require("./routes/router");

const cors = require("cors");

app.use(express.json());

app.use(cors());

app.use(router);

app.use(
  "/uploads",
  express.static("./uploads")
);

/* DOWNLOAD ROUTE */

app.get("/download/:img", (req, res) => {

  const fileName = req.params.img;

  const filePath = path.join(
    __dirname,
    "uploads",
    fileName
  );

  res.download(filePath);
});

app.listen(port, () => {

  console.log(
    `server is running on port ${port}`
  );
});


 