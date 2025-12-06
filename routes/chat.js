const express = require('express');
const router = express.Router();
require('dotenv').config();

router.post('/', async (req, res) => {
  const { message } = req.body;

  if (!message) return res.status(400).json({ error: "No message sent" });

  // Temporary test response if API not connected
  if (!process.env.CHAT_API_KEY) {
    return res.json({ reply: "Chatbot API key not configured yet ✅" });
  }

  // You will plug real chatbot API later here

  res.json({ reply: "Chatbot working ✅" });
});

module.exports = router;
