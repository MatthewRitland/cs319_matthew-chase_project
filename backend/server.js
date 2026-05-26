require("dotenv").config({ path: "./config/.env" });
const express = require("express");
const app = express();
const cors = require("cors");
const bodyParser = require("body-parser");

// mysql connection
const db = require("./config/db");

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Routes
app.use("/api/auth", require("./api/auth"));
app.use("/api/users", require("./api/users"));
app.use("/api/languages", require("./api/languages"));
app.use("/api/tools", require("./api/tools"));
app.use("/api/suggestions", require("./api/suggestions"));
app.use("/api/favorites", require("./api/favorites"));
app.use("/api/about", require("./api/about"));
app.use("/api/history", require("./api/history"));
app.use("/api/forums", require("./api/forums"));

const PORT = 8081;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
