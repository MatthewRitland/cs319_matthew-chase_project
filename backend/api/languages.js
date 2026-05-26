const router = require("express").Router();
const db = require("../config/db");
const tokenMiddleware = require("./tokenMiddleware.js");

// all language retrieval
router.get("/", async (req, res) => {
  try {
    const [languages] = await db.query("SELECT * FROM languages");

    if (languages.length === 0) {
      return res.status(404).json({ message: "No languages found" });
    }

    res.status(200).json(languages);
  } catch (err) {
    console.error("Error fetching languages:", err);
    res.status(500).json({ message: "Internal server error" });
  }
});

// single language retrieval (for details)
router.get("/:id", async (req, res) => {
  try {
    const [languages] = await db.query("SELECT * FROM languages WHERE id = ?", [
      req.params.id,
    ]);

    if (languages.length === 0) {
      return res.status(404).json({ message: "Language not found" });
    }

    res.status(200).json(languages[0]);
  } catch (err) {
    console.error("Error fetching language:", err);
    res.status(500).json({ message: "Internal server error" });
  }
});

// language deletion (for admins)
router.delete("/:id", tokenMiddleware, async (req, res) => {
  try {
    const { id } = req.params;

    if (req.user.role !== "admin") {
      return res.status(401).json({ message: "Unauthorized for account type" });
    }

    const [result] = await db.query("DELETE FROM languages WHERE id = ?", [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Language not found" });
    }

    return res.status(204).json({ message: "Language deleted successfully" });
  } catch (err) {
    console.error("Delete language error:", err);
    return res.status(500).json({ message: "Server error" });
  }
});

// language editing (for admins)
router.put("/:id", tokenMiddleware, async (req, res) => {
  try {
    const { id } = req.params;

    if (req.user.role !== "admin") {
      return res.status(401).json({ message: "Unauthorized for account type" });
    }

    const {
      name,
      description,
      logo_url,
      release_year,
      typing,
      creator,
      level,
      paradigms,
      advantages,
      use_cases,
    } = req.body;

    const [result] = await db.query(
      "UPDATE languages SET name=?, description=?, logo_url=?, release_year=?, typing=?, creator=?, level=?, paradigms=?, advantages=?, use_cases=? WHERE id=?",
      [
        name,
        description,
        logo_url,
        release_year,
        typing,
        creator,
        level,
        paradigms,
        JSON.stringify(advantages),
        JSON.stringify(use_cases),
        id,
      ],
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Language not found" });
    }

    res.status(204).json({ message: "Language updated successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// language creation from an approved suggestion (for admins)
router.post("/", tokenMiddleware, async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(401).json({ message: "Unauthorized for account type" });
    }

    const data = req.body;

    const [result] = await db.query(
      "INSERT INTO languages (name, logo_url, release_year, creator, description, level, typing, paradigms, advantages, use_cases) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?);",
      [
        data.name,
        data.logo_url,
        data.release_year,
        data.creator,
        data.description,
        data.level,
        data.typing,
        data.paradigms,
        JSON.stringify(data.advantages),
        JSON.stringify(data.use_cases),
      ],
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Language not added" });
    }

    res.status(201).json({ message: "Language created from suggestion" });
  } catch (err) {
    console.error("Error applying language suggestion:", err);
    res.status(500).json({ message: "Failed to apply language suggestion" });
  }
});

module.exports = router;
