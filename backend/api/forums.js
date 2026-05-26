const router = require("express").Router();
const db = require("../config/db");
const tokenMiddleware = require("./tokenMiddleware.js");

// all threads retrieval
router.get("/", async (req, res) => {
  try {
    const [threads] = await db.query("SELECT * FROM threads");

    if (threads.length === 0) {
      return res.status(200).json(threads);
    }

    res.status(200).json(threads);
  } catch (err) {
    console.error("Error fetching threads:", err);
    res.status(500).json({ message: "Internal server error" });
  }
});

// single thread's messages retrieval (for when user uncollapse a thread or something)
router.get("/:id", async (req, res) => {
  try {
    const query = `
      SELECT messages.*, users.name AS user_name 
      FROM messages 
      JOIN users ON messages.user_id = users.id
      WHERE messages.thread_id = ?
    `;

    const [messages] = await db.query(query, [req.params.id]);

    res.status(200).json(messages);
  } catch (err) {
    console.error("Error fetching messages:", err);
    res.status(500).json({ message: "Internal server error" });
  }
});

// thread deletion
router.delete("/:id", tokenMiddleware, async (req, res) => {
  try {
    const { id } = req.params;

    if (req.user.role !== "admin") {
      return res.status(401).json({ message: "Unauthorized for account type" });
    }

    // delete the messages inside the thread first
    await db.query("DELETE FROM messages WHERE thread_id = ?", [id]);

    const [result] = await db.query("DELETE FROM threads WHERE id = ?", [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Thread not found" });
    }

    return res.status(204).json({ message: "Thread deleted successfully" });
  } catch (err) {
    console.error("Delete thread error:", err);
    return res.status(500).json({ message: "Server error" });
  }
});

// thread creation
router.post("/", tokenMiddleware, async (req, res) => {
  try {
    const data = req.body;

    const [result] = await db.query(
      "INSERT INTO threads (name) VALUES (?);",
      [data.name]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Thread not added" });
    }

    res.status(201).json({ message: "Thread created successfully" });
  } catch (err) {
    console.error("Error creating thread:", err);
    res.status(500).json({ message: "Failed to create thread" });
  }
});

// message creation
router.post("/messages", tokenMiddleware, async (req, res) => {
  try {
    const data = req.body;

    const userId = req.user.userId;

    const [result] = await db.query(
      "INSERT INTO messages (thread_id, user_id, content) VALUES (?, ?, ?);",
      [
        data.thread_id,
        userId,
        data.content
      ]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Message not added" });
    }

    res.status(201).json({ message: "Message posted successfully" });
  } catch (err) {
    console.error("Error posting message:", err);
    res.status(500).json({ message: "Failed to post message" });
  }
});


// message editing
router.put("/messages/:id", tokenMiddleware, async (req, res) => {
  try {
    const messageId = req.params.id;
    const userId = req.user.userId;
    const { content } = req.body;

    const [messageRows] = await db.query("SELECT user_id FROM messages WHERE id = ?", [messageId]);

    if (messageRows.length === 0) {
      return res.status(404).json({ message: "Message not found" });
    }

    if (messageRows[0].user_id !== userId) {
      return res.status(403).json({ message: "Unauthorized: You can only edit your own messages" });
    }

    await db.query("UPDATE messages SET content = ? WHERE id = ?", [content, messageId]);

    res.status(200).json({ message: "Message updated successfully" });
  } catch (err) {
    console.error("Error editing message:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// message deletion
router.delete("/messages/:id", tokenMiddleware, async (req, res) => {
  try {
    const messageId = req.params.id;
    const userId = req.user.userId;
    const userRole = req.user.role;

    const [messageRows] = await db.query("SELECT user_id FROM messages WHERE id = ?", [messageId]);

    if (messageRows.length === 0) {
      return res.status(404).json({ message: "Message not found" });
    }

    if (userRole !== "admin" && messageRows[0].user_id !== userId) {
      return res.status(403).json({ message: "Unauthorized to delete this message" });
    }

    await db.query("DELETE FROM messages WHERE id = ?", [messageId]);

    res.status(204).send();
  } catch (err) {
    console.error("Error deleting message:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;