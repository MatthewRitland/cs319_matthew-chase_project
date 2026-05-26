const router = require("express").Router();
const bcrypt = require("bcryptjs");
const db = require("../config/db");
const tokenMiddleware = require("./tokenMiddleware");

// update account info
router.put("/:id", tokenMiddleware, async (req, res) => {
  const userId = req.params.id;

  try {
    if (req.user.role === "admin") {
      // IF ADMIN
      var { name, email, role, password } = req.body;

      if (!role) {
        role = req.user.role;
      }

      const [users] = await db.query("SELECT * FROM users WHERE id = ?", [
        userId,
      ]);
      if (users.length === 0) {
        return res.status(404).json({ message: "User not found." });
      }

      const [existing] = await db.query(
        "SELECT id FROM users WHERE email = ? AND id != ?",
        [email, userId],
      );

      if (existing.length > 0) {
        return res.status(400).json({ message: "Email already registered" });
      }

      let hashedPassword = users[0].password;

      // if password provided, replace hashedpassword
      if (password) {
        hashedPassword = bcrypt.hashSync(password, 10);
      }

      await db.query(
        "UPDATE users SET name = ?, email = ?, role = ?, password = ? WHERE id = ?",
        [name, email, role, hashedPassword, userId],
      );

      const updatedUser = {
        id: userId,
        name: name,
        email: email,
        role: role,
      };

      res.status(200).json(updatedUser);
    } else {
      // IF USER
      const { name, email, password, oldPassword } = req.body;

      // ensure a user can only update their own account
      if (req.user.userId != userId) {
        return res.status(401).json({ message: "Unauthorized action." });
      }

      const [users] = await db.query("SELECT * FROM users WHERE id = ?", [
        userId,
      ]);
      if (users.length === 0) {
        return res.status(404).json({ message: "User not found." });
      }

      const [existing] = await db.query(
        "SELECT id FROM users WHERE email = ? AND id != ?",
        [email, userId],
      );

      if (existing.length > 0) {
        return res.status(400).json({ message: "Email already registered" });
      }

      let hashedPassword = users[0].password;

      // if password provided, replace hashedpassword
      if (password) {
        if (!oldPassword) {
          return res.status(400).json({
            message: "Old password is required to set a new password.",
          });
        }

        const isMatch = bcrypt.compareSync(oldPassword, hashedPassword);
        if (!isMatch) {
          return res
            .status(400)
            .json({ message: "Old password is incorrect." });
        }

        hashedPassword = bcrypt.hashSync(password, 10);
      }

      await db.query(
        "UPDATE users SET name = ?, email = ?, password = ? WHERE id = ?",
        [name, email, hashedPassword, userId],
      );

      const updatedUser = {
        id: userId,
        name: name,
        email: email,
        role: req.user.role,
      };

      res.status(200).json(updatedUser);
    }
  } catch (err) {
    console.error("Error updating user:", err);
    res.status(500).json({ message: "Server error updating user." });
  }
});

// delete account
router.delete("/:id", tokenMiddleware, async (req, res) => {
  const userId = req.params.id;

  try {
    // ensure a user can only delete their own account, or that they are an admin
    if (req.user.userId != userId && req.user.role === "user") {
      return res.status(401).json({ message: "Unauthorized action." });
    }

    const [users] = await db.query("SELECT * FROM users WHERE id = ?", [
      userId,
    ]);
    if (users.length === 0) {
      return res.status(404).json({ message: "User not found." });
    }

    await db.query("DELETE FROM users WHERE id = ?", [userId]);

    res.status(200).json({ message: "Account deleted successfully." });
  } catch (err) {
    console.error("Error deleting user:", err);
    res.status(500).json({ message: "Server error deleting user." });
  }
});

// get all users (for admin)
router.get("/", tokenMiddleware, async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(401).json({ message: "Unauthorized." });
    }

    const [users] = await db.query(
      "SELECT id, name, email, role FROM users ORDER BY id ASC",
    );

    res.status(200).json(users);
  } catch (err) {
    console.error("Error fetching users:", err);
    res.status(500).json({ message: "Server error fetching users." });
  }
});

// get a single user (for admin)
router.get("/:id", tokenMiddleware, async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(401).json({ message: "Unauthorized." });
    }

    const [users] = await db.query(
      "SELECT id, name, email, role FROM users WHERE id = ?",
      [req.params.id],
    );

    if (users.length === 0) {
      return res.status(404).json({ message: "User not found." });
    }

    res.status(200).json(users[0]);
  } catch (err) {
    console.error("Error fetching user:", err);
    res.status(500).json({ message: "Server error fetching user." });
  }
});

module.exports = router;
