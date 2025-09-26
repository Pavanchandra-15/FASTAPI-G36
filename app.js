require("dotenv").config();
const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const cors = require("cors");

const calcRoutes = require("./routes/calcRoutes");

const app = express();
app.use(express.json());
app.use(cors());

const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "1h";

// Demo users
const users = [
    { username: "alice", passwordHash: bcrypt.hashSync("alicepassword", 10) },
    { username: "bob", passwordHash: bcrypt.hashSync("bobpassword", 10) }
];

// Login route
app.post("/login", async (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) return res.status(400).json({ error: "username & password required" });

    const user = users.find(u => u.username === username);
    if (!user) return res.status(401).json({ error: "invalid credentials" });

    const match = await bcrypt.compare(password, user.passwordHash);
    if (!match) return res.status(401).json({ error: "invalid credentials" });

    const token = jwt.sign({ username }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
    res.json({ token, expiresIn: JWT_EXPIRES_IN });
});

// Mount calculator routes
app.use("/calc", calcRoutes);

// Health check
app.get("/", (req, res) => res.send("Calculator API running"));

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
