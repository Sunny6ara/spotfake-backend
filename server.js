const express = require("express");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// Fake detection function
function detectFake(msg) {
  const words = ["lottery", "win money", "click link", "OTP", "urgent"];
  msg = msg.toLowerCase();

  for (let w of words) {
    if (msg.includes(w)) return "FAKE 🚨";
  }
  return "REAL ✅";
}

// API route
app.post("/check", (req, res) => {
  const { message } = req.body;
  const result = detectFake(message);
  res.json({ result });
});

// home route
app.get("/", (req, res) => {
  res.send("SpotFake Backend Running 🚀");
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log("Server running on http://localhost:5000");
});