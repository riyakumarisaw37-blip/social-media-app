const router = require("express").Router();
const guard = require("../middleware/guard");

// 🔒 Protected Profile Route
router.get("/profile", guard, (req, res) => {
  res.json({
    message: "Protected profile data",
    user: req.user,
  });
});

module.exports = router;