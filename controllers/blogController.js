const supabase = require('../config/supabase');

exports.createBlog = async (req, res) => {
  const { title, content, category } = req.body;
  const { error } = await supabase.from('blogs').insert([{ title, content, category }]);
  if (error) return res.status(400).json(error);
  res.json({ success: true });
};

exports.getBlogs = async (req, res) => {
  const { data, error } = await supabase.from('blogs').select('*').order('created_at', { ascending: false });
  if (error) return res.status(400).json(error);
  res.json(data);
};
