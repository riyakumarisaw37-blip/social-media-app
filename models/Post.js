const mongoose = require("mongoose");

const PostSchema = new mongoose.Schema({
  userId: String,
  content: String,
});

module.exports = mongoose.model("Post", PostSchema);