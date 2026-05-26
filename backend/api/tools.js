const router = require("express").Router();
const db = require("../config/db");
const tokenMiddleware = require("./tokenMiddleware.js");

// all tool retrieval
router.get("/", async (req, res) => {
  try {
    const [tools] = await db.query("SELECT * FROM tools");

    if (tools.length === 0) {
      return res.status(404).json({ message: "No tools found" });
    }

    res.status(200).json(tools);
  } catch (err) {
    console.error("Error fetching tools:", err);
    res.status(500).json({ message: "Internal server error" });
  }
});

// single tool retrieval (for details)
router.get("/:id", async (req, res) => {
  try {
    const [tools] = await db.query("SELECT * FROM tools WHERE id = ?", [
      req.params.id,
    ]);

    if (tools.length === 0) {
      return res.status(404).json({ message: "Tool not found" });
    }

    res.status(200).json(tools[0]);
  } catch (err) {
    console.error("Error fetching tool:", err);
    res.status(500).json({ message: "Internal server error" });
  }
});

// tool deletion (for admins)
router.delete("/:id", tokenMiddleware, async (req, res) => {
  try {
    const { id } = req.params;

    if (req.user.role !== "admin") {
      return res.status(401).json({ message: "Unauthorized for account type" });
    }

    const [result] = await db.query("DELETE FROM tools WHERE id = ?", [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Tool not found" });
    }

    return res.status(204).json({ message: "Tool deleted successfully" });
  } catch (err) {
    console.error("Delete tool error:", err);
    return res.status(500).json({ message: "Server error" });
  }
});

// tool editing (for admins)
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
      type,
      release_year,
      creator,
      popularity,
      languages,
      use_cases,
    } = req.body;
    const [result] = await db.query(
      "UPDATE tools SET name=?, description=?, logo_url=?, type=?, release_year=?, creator=?, popularity=?, languages=?, use_cases=? WHERE id=?",
      [
        name,
        description,
        logo_url,
        type,
        release_year,
        creator,
        popularity,
        JSON.stringify(languages),
        JSON.stringify(use_cases),
        id,
      ],
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Tool not found" });
    }

    res.status(204).json({ message: "Tool updated successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// tool creation from an approved suggestion (for admins)
router.post("/", tokenMiddleware, async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(401).json({ message: "Unauthorized for account type" });
    }

    const data = req.body;

    const [result] = await db.query(
      "INSERT INTO tools (name, logo_url, release_year, creator, description, type, popularity, languages, use_cases) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?);",
      [
        data.name,
        data.logo_url,
        data.release_year,
        data.creator,
        data.description,
        data.type,
        data.popularity,
        JSON.stringify(data.languages),
        JSON.stringify(data.use_cases),
      ],
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Tool not added" });
    }

    res.status(201).json({ message: "Tool created from suggestion" });
  } catch (err) {
    console.error("Error applying tool suggestion:", err);
    res.status(500).json({ message: "Failed to apply tool suggestion" });
  }
});

module.exports = router;
