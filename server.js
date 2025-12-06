require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');

const chatbotRoutes = require('./routes/chatbot');
const blogRoutes = require('./routes/blog');

const app = express();

app.use(cors());
app.use(helmet());
app.use(express.json());

app.use('/api/chat', chatbotRoutes);
app.use('/api/blogs', blogRoutes);

app.get("/", (req, res) => {
  res.send("Backend running successfully ✅");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log("Server running on port " + PORT));
// console.log("GROQ =", process.env.GROQ_API_KEY);

const adminRoutes = require('./routes/admin');
app.use('/api/admin', adminRoutes);

const contactRoutes = require('./routes/contact');
app.use('/api/contact', contactRoutes);

const rateLimit = require('express-rate-limit');

const chatLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 80
});

app.use('/api/chat', chatLimiter);

