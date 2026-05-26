const router = require("express").Router();
const db = require("../config/db");
const tokenMiddleware = require("./tokenMiddleware.js");

// all user favorites retrieval
router.get("/:userId", tokenMiddleware, async (req, res) => {
  try {
    const [favorites] = await db.query("SELECT * FROM favorites WHERE user_id = ?", [
      req.params.userId,
    ]);

    if (favorites.length === 0) {
      return res.status(200).json(favorites);
    }

    res.status(200).json(favorites);
  } catch (err) {
    console.error("Error fetching favorites:", err);
    res.status(500).json({ message: "Internal server error" });
  }
});

// favorite deletion (all users)
router.delete("/:id", tokenMiddleware, async (req, res) => {
  try {
    const { id } = req.params;

    const [result] = await db.query("DELETE FROM favorites WHERE id = ?", [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Favorite not found" });
    }

    return res.status(200).json({ message: "Favorite deleted successfully" });
  } catch (err) {
    console.error("Delete favorite error:", err);
    return res.status(500).json({ message: "Server error" });
  }
});

// favorite memo editing
router.put("/:id", tokenMiddleware, async (req, res) => {
  try {
    const { id } = req.params;

    const {
      note,
    } = req.body;
    const [result] = await db.query(
      "UPDATE favorites SET note=? WHERE id=?",
      [
        note,
        id,
      ],
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Favorite not found" });
    }

    res.status(200).json({ message: "Favorite updated successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// favorite creation
router.post("/", tokenMiddleware, async (req, res) => {
  try {
    const data = req.body;
    const userId = req.user.userId;
    const [result] = await db.query(
      "INSERT INTO favorites (user_id, entity_type, entity_id, entity_name, note) VALUES (?, ?, ?, ?, ?);",
      [
        userId,
        data.entity_type,
        data.entity_id,
        data.entity_name,
        data.note || "",
      ],
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Favorite not added" });
    }

    res.status(201).json({ message: "Favorite created successfully" });
  } catch (err) {
    console.error("Error applying favorite:", err);
    res.status(500).json({ message: "Failed to apply favorite" });
  }
});

module.exports = router;