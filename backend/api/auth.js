const router = require("express").Router();
const bcrypt = require("bcryptjs");
const jwt = require("jwt-simple");
const db = require("../config/db");

// Create endpoint for signup
router.post("/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const [existing] = await db.query("SELECT id FROM users WHERE email = ?", [
      email,
    ]);

    if (existing.length > 0) {
      return res.status(400).json({ message: "Email already registered" });
    }

    const hashedPassword = bcrypt.hashSync(password, 10);

    await db.query(
      "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
      [name, email, hashedPassword],
    );

    return res.status(201).json({ message: "User created successfully" });
  } catch (e) {
    console.error("Signup error:", e);
    return res.status(500).json({ message: "Server error" });
  }
});

// Create endpoint for login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const [users] = await db.query("SELECT * FROM users WHERE email = ?", [
      email,
    ]);

    if (users.length === 0) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const user = users[0];
    const isMatch = bcrypt.compareSync(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const token = jwt.encode(
      {
        userId: user.id,
        role: user.role,
        exp: Date.now() + 24 * 60 * 60 * 1000,
      },
      process.env.JWT_SECRET,
    );

    return res.status(200).json({
      message: "Login Successful",
      token: token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (e) {
    console.error("Login error:", e);
    return res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
