const router = require("express").Router();
const Post = require("../models/Post");

// Create Post
router.post("/", async (req, res) => {
  try {
    const post = new Post(req.body);
    await post.save();
    res.json("Post created");
  } catch (err) {
    res.status(500).json(err);
  }
});

// Get All Posts
router.get("/", async (req, res) => {
  const posts = await Post.find();
  res.json(posts);
});

module.exports = router;