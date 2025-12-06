const express = require('express');
const router = express.Router();
const { createBlog, getBlogs } = require('../controllers/blogController');

// Create blog
const auth = require('../middleware/auth');
router.post('/', auth, createBlog);


// Get all blogs
router.get('/', getBlogs);

module.exports = router;
