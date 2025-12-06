const express = require('express');
const router = express.Router();
const rateLimit = require('express-rate-limit');
const { chatWithBot } = require('../controllers/chatbotController');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 30 // limit each IP
});

router.post('/', limiter, chatWithBot);

module.exports = router;
