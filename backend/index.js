const express = require("express");
const cors = require("cors");
const pool = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

// API: Create Quiz
app.post("/api/quiz", async (req, res) => {
  const { title } = req.body;
  const pinCode = Math.floor(100000 + Math.random() * 900000).toString();
  try {
    const result = await pool.query(
      "INSERT INTO quizzes (title, pin_code, status) VALUES ($1, $2, $3) RETURNING *",
      [title || "My Live Quiz", pinCode, "WAITING"],
    );
    res.status(201).json({ success: true, quiz: result.rows[0] });
  } catch (error) {
    res.status(500).json({ error: "Database error" });
  }
});

// API: Join Quiz
app.post("/api/join", async (req, res) => {
  const { pin, nickname } = req.body;
  try {
    const quizRes = await pool.query(
      "SELECT id FROM quizzes WHERE pin_code = $1",
      [pin],
    );
    if (quizRes.rows.length === 0)
      return res.status(404).json({ error: "Invalid PIN" });

    const playerRes = await pool.query(
      "INSERT INTO participants (quiz_id, nickname) VALUES ($1, $2) RETURNING *",
      [quizRes.rows[0].id, nickname],
    );
    res.status(200).json({ success: true, player: playerRes.rows[0] });
  } catch (error) {
    res.status(500).json({ error: "Database error" });
  }
});

if (process.env.NODE_ENV !== "production") {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
}
module.exports = app;
