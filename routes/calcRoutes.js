// routes/calcRoutes.js
const express = require("express");
const router = express.Router();
const { calculate } = require("../controllers/calcController");

// Middleware to verify token
const jwt = require("jsonwebtoken");
const JWT_SECRET = process.env.JWT_SECRET;

function verifyToken(req, res, next) {
    const authHeader = req.headers["authorization"];
    if (!authHeader) return res.status(401).json({ error: "Authorization header missing" });

    const parts = authHeader.split(" ");
    if (parts.length !== 2 || parts[0] !== "Bearer")
        return res.status(400).json({ error: "Malformed header" });

    jwt.verify(parts[1], JWT_SECRET, (err, payload) => {
        if (err) return res.status(401).json({ error: "Invalid or expired token" });
        req.user = payload;
        next();
    });
}

// Protected calculator route
router.post("/", verifyToken, calculate);

module.exports = router;
