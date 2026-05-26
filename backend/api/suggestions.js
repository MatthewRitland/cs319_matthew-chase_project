const router = require("express").Router();
const db = require("../config/db");
const tokenMiddleware = require("./tokenMiddleware");

// create new suggestion (for any user)
router.post("/", tokenMiddleware, async (req, res) => {
  try {
    const { suggested_by, type, target_id, suggestion } = req.body;

    const [result] = await db.query(
      "INSERT INTO suggestions (suggested_by, type, target_id, suggestion) VALUES (?, ?, ?, ?)",
      [suggested_by, type, target_id, JSON.stringify(suggestion)],
    );

    if (result.affectedRows === 0) {
      return res.status(400).json({ message: "Suggestion creation failed" });
    }

    res.status(201).json({ message: "Suggestion submitted" });
  } catch (err) {
    console.error("Suggestion error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// get pending suggestions list (for admins)
router.get("/", tokenMiddleware, async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(401).json({ message: "Unauthorized for account type" });
    }

    const [suggestions] = await db.query(
      "SELECT s.id, s.type, s.status, s.suggested_by, s.suggestion, s.target_id, u.name AS suggested_by_name FROM suggestions s LEFT JOIN users u ON u.id = s.suggested_by WHERE s.status = \'pending\';",
    );

    if (suggestions.length === 0) {
      return res.status(404).json({ message: "No suggestions found" });
    }

    res.status(200).json(suggestions);
  } catch (err) {
    console.error("Error fetching suggestions:", err);
    res.status(500).json({ message: "Failed to fetch suggestions" });
  }
});

// get single suggestion for detailed view (for admins)
router.get("/:id", tokenMiddleware, async (req, res) => {
  const { id } = req.params;

  if (req.user.role !== "admin") {
    return res.status(401).json({ message: "Unauthorized for account type" });
  }

  try {
    const [suggestions] = await db.query(
      "SELECT s.id, s.type, s.status, s.suggested_by, s.suggestion, s.target_id, u.name AS suggested_by_name FROM suggestions s LEFT JOIN users u ON u.id = s.suggested_by WHERE s.id = ? LIMIT 1;",
      [id],
    );

    if (suggestions.length === 0) {
      return res.status(404).json({ message: "Suggestion not found" });
    }

    res.status(200).json(suggestions[0]);
  } catch (err) {
    console.error("Error fetching suggestion:", err);
    res.status(500).json({ message: "Failed to fetch suggestion" });
  }
});

// approve suggestion (for admins)
router.put("/:id", tokenMiddleware, async (req, res) => {
  const { id } = req.params;

  if (req.user.role !== "admin") {
    return res.status(401).json({ message: "Unauthorized for account type" });
  }

  try {
    const [suggestions] = await db.query(
      "SELECT * FROM suggestions WHERE id = ? LIMIT 1;",
      [id],
    );

    if (suggestions.length === 0) {
      return res.status(404).json({ message: "Suggestion not found" });
    }

    const suggestion = suggestions[0];
    const userId = suggestion.suggested_by;
    const data = suggestion.suggestion;

    // apply suggestion via correct router
    const endpoint =
      suggestion.type === "language"
        ? "http://127.0.0.1:8081/api/languages"
        : "http://127.0.0.1:8081/api/tools";

    const postResponse = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-auth": req.headers["x-auth"],
      },
      body: JSON.stringify(data),
    });

    if (!postResponse.ok) {
      return res
        .status(500)
        .json({ message: "Suggestion not added to gallery" });
    }

    await db.query("UPDATE suggestions SET status = 'approved' WHERE id = ?;", [
      id,
    ]);

    // add contributor listing
    const contributorResponse = await fetch("http://127.0.0.1:8081/api/about", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-auth": req.headers["x-auth"],
      },
      body: JSON.stringify({
        user_id: userId,
        bio: "Wrote an approved suggestion for the language/tool gallery pages",
      }),
    });

    if (!contributorResponse.ok) {
      return res
        .status(500)
        .json({ message: "Contributor creation for suggestion failed" });
    }

    res.status(204).json({ message: "Suggestion approved" });
  } catch (err) {
    console.error("Error approving suggestion:", err);
    res.status(500).json({ message: "Failed to approve suggestion" });
  }
});

// deny (delete) suggestion (for admins)
router.delete("/:id", tokenMiddleware, async (req, res) => {
  const { id } = req.params;

  if (req.user.role !== "admin") {
    return res.status(401).json({ message: "Unauthorized for account type" });
  }

  try {
    const [result] = await db.query("DELETE FROM suggestions WHERE id = ?;", [
      id,
    ]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Suggestion not found" });
    }

    res.status(204).json({ message: "Suggestion denied and removed" });
  } catch (err) {
    console.error("Error denying suggestion:", err);
    res.status(500).json({ message: "Failed to deny suggestion" });
  }
});

module.exports = router;
