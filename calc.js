const express = require("express");
const app = express();

app.use(express.json());

// ➕ Addition
app.get("/add", (req, res) => {
  const a = Number(req.query.a);
  const b = Number(req.query.b);
  res.send(`Result: ${a + b}`);
});

// ➖ Subtraction
app.get("/sub", (req, res) => {
  const a = Number(req.query.a);
  const b = Number(req.query.b);
  res.send(`Result: ${a - b}`);
});

// ✖️ Multiplication
app.get("/mul", (req, res) => {
  const a = Number(req.query.a);
  const b = Number(req.query.b);
  res.send(`Result: ${a * b}`);
});

// ➗ Division
app.get("/div", (req, res) => {
  const a = Number(req.query.a);
  const b = Number(req.query.b);

  if (b === 0) {
    return res.send("Cannot divide by zero");
  }

  res.send(`Result: ${a / b}`);
});

// Server start
app.listen(3000, () => {
  console.log("Server running on port 3000");
});