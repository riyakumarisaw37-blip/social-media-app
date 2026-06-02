const jwt = require("jsonwebtoken");

const guard = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json("No token provided");
  }

  try {
    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, "secretKey123");

    req.user = decoded;
    next();
  } catch (err) {
    return res.status(403).json("Invalid token");
  }
};

module.exports = guard;