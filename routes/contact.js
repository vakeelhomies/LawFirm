const express = require('express');
const supabase = require('../config/supabase');

const router = express.Router();

router.post('/', async (req, res) => {
  const { name, email, message } = req.body;

  const { error } = await supabase.from('contacts')
    .insert([{ name, email, message }]);

  if (error) return res.status(400).json(error);
  res.json({ success: true });
});

module.exports = router;
