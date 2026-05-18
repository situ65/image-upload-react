 const mongoose = require("mongoose");

const DB = "mongodb://localhost:27017/ImgUpload";

mongoose.connect(DB)
.then(() => console.log("DATABASE connected"))
.catch((err) => console.log("error " + err.message));