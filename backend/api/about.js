const router = require("express").Router();
const db = require("../config/db");
const tokenMiddleware = require("./tokenMiddleware");

router.get("/", async (req, res) => {
  try {
    const [faqs] = await db.query("SELECT * FROM faqs");
    const [team] = await db.query(
      "SELECT * FROM team_members ORDER BY name ASC",
    );
    const [contributors] = await db.query(
      "SELECT * FROM contributors ORDER BY name ASC",
    );

    res.status(200).json({
      faqs,
      team,
      contributors,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// create new contributor listing (for admins)
router.post("/", tokenMiddleware, async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(401).json({ message: "Unauthorized for account type" });
    }
    const { user_id, bio } = req.body;

    const [contributors] = await db.query(
      "SELECT * FROM contributors WHERE user_id = ?",
      [user_id],
    );

    if (contributors.length !== 0) {
      return res.status(204).json({ message: "Contributor already listed" });
    }

    const [users] = await db.query("SELECT * FROM users WHERE id = ?", [
      user_id,
    ]);

    if (users.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }
    const user = users[0];
    userRole = user.role.charAt(0).toUpperCase() + user.role.slice(1);

    const [result] = await db.query(
      "INSERT INTO contributors (user_id, name, role, bio) VALUES (?, ?, ?, ?)",
      [user_id, user.name, userRole, bio],
    );

    if (result.affectedRows === 0) {
      return res.status(400).json({ message: "Suggestion creation failed" });
    }

    res.status(201).json({ message: "Contributor added" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
