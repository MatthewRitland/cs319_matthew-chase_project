const router = require("express").Router();
const db = require("../config/db");
const tokenMiddleware = require("./tokenMiddleware.js");

// all historic events retrieval
router.get("/", async (req, res) => {
  try {
    const [historicEvents] = await db.query("SELECT * FROM history ORDER BY year ASC");

    if (historicEvents.length === 0) {
      return res.status(404).json({ message: "No historic events found" });
    }

    res.status(200).json(historicEvents);
  } catch (err) {
    console.error("Error fetching historic events:", err);
    res.status(500).json({ message: "Internal server error" });
  }
});

// single historic event retrieval
router.get("/:id", async (req, res) => {
  try {
    const [historicEvents] = await db.query("SELECT * FROM history WHERE id = ?", [
      req.params.id,
    ]);

    if (historicEvents.length === 0) {
      return res.status(404).json({ message: "Historic Event not found" });
    }

    res.status(200).json(historicEvents[0]);
  } catch (err) {
    console.error("Error fetching historic event:", err);
    res.status(500).json({ message: "Internal server error" });
  }
});

// historic event deletion (for admins)
router.delete("/:id", tokenMiddleware, async (req, res) => {
  try {
    const { id } = req.params;

    if (req.user.role !== "admin") {
      return res.status(401).json({ message: "Unauthorized for account type" });
    }

    const [result] = await db.query("DELETE FROM history WHERE id = ?", [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Historic Event not found" });
    }

    return res.status(200).json({ message: "Historic Event deleted successfully" });
  } catch (err) {
    console.error("Delete historic event error:", err);
    return res.status(500).json({ message: "Server error" });
  }
});

// historic event editing (for admins)
router.put("/:id", tokenMiddleware, async (req, res) => {
  try {
    const { id } = req.params;

    if (req.user.role !== "admin") {
      return res.status(401).json({ message: "Unauthorized for account type" });
    }

    const {
      year,
      title,
      description,
      image_url,
    } = req.body;
    const [result] = await db.query(
      "UPDATE history SET year=?, title=?, description=?, image_url=? WHERE id=?",
      [
        year,
        title,
        description,
        image_url,
        id,
      ],
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Historic Event not found" });
    }

    res.status(200).json({ message: "Historic Event updated successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// historic event creation from an approved suggestion (for admins)
router.post("/", tokenMiddleware, async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(401).json({ message: "Unauthorized for account type" });
    }

    const data = req.body;

    const [result] = await db.query(
      "INSERT INTO history (year, title, description, image_url) VALUES (?, ?, ?, ?);",
      [
        data.year,
        data.title,
        data.description,
        data.image_url,
      ],
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Historic Event not added" });
    }

    res.status(201).json({ message: "Historic Event created from suggestion" });
  } catch (err) {
    console.error("Error applying historic event suggestion:", err);
    res.status(500).json({ message: "Failed to apply historic event suggestion" });
  }
});

module.exports = router;
