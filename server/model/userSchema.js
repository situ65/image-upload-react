 const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({

  /* USER INFO */

  username: {
    type: String,
    required: true,
  },

  email: {
    type: String,
  },

  password: {
    type: String,
  },

  /* IMAGE INFO */

  fname: {
    type: String,
    required: true,
  },

  title: {
    type: String,
    required: true,
  },

  desc: {
    type: String,
    required: true,
  },

  category: {
    type: String,
    default: "Nature",
  },

  likes: {
    type: Number,
    default: 0,
  },

  comments: [
    {
      text: String,

      date: {
        type: Date,
        default: Date.now,
      },
    },
  ],

  imgpath: {
    type: String,
    required: true,
  },

  date: {
    type: Date,
    default: Date.now,
  },
});

const users = mongoose.model(
  "users",
  userSchema
);

module.exports = users;