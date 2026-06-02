const path = require('path');
console.log(path.resolve(__dirname, '../models/User.js'));
const router = require("express").Router();
const User = require("../models/User");
const jwt = require("jsonwebtoken");

// REGISTER
router.post("/register", async (req, res) => {
  try {
    const user = await User.findOne({ email: req.body.email });
    if (user) return res.json("User already exists");

    const newUser = new User(req.body);
    await newUser.save();

    res.json("User registered");
  } catch (err) {
    res.status(500).json(err);
  }
});

// LOGIN
router.post("/login", async (req, res) => {
  const user = await User.findOne({ email: req.body.email });

  if (!user) return res.json("User not found");

  if (user.password !== req.body.password)
    return res.json("Wrong password");

  const token = jwt.sign(
    { id: user._id },
    "secretKey123",
    { expiresIn: "1d" }
  );

  res.json({
    message: "Login successful",
    token: token,
  });
});


module.exports = router;