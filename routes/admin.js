const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { email, passwordHash } = require('../config/admin');

const router = express.Router();

router.post('/login', async (req, res) => {
  const { email: inputEmail, password } = req.body;

  if (inputEmail !== email) 
    return res.status(401).json({ error: "Invalid user" });

  const valid = await bcrypt.compare(password, passwordHash);

  if (!valid) 
    return res.status(401).json({ error: "Wrong password" });

  const token = jwt.sign({ email }, process.env.JWT_SECRET, { expiresIn: '2h' });

  res.json({ token });
});

module.exports = router;
