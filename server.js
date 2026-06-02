require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(express.json());


const authRoute = require("./routes/auth");
app.use("/api/auth", authRoute);

const userRoute = require("./routes/user");
app.use("/api/user", userRoute);

const postRoute = require("./routes/post");
app.use("/api/posts", postRoute);

// MongoDB connect
mongoose.connect(process.env.MONGODB_URI)
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log("Mongo Error:", err));

app.get("/", (req, res) => {
  res.send("Social Media App Running");
});

app.get("/api", (req, res) => {
  res.json({ message: "API is working" });
});

app.listen(process.env.PORT, () => {
  console.log("Server running on port", process.env.PORT);
});