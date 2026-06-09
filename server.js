const express = require('express');
const cors = require('cors');
const path = require('path');
const projects = require('./projects.json');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

app.get('/api/projects', (req, res) => {
  res.json(projects);
});

app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ success: false, message: 'All fields are required.' });
  }
  res.json({ success: true, message: 'Thank you! Your message was received.' });
});

app.listen(PORT, () => {
  console.log(`Portfolio website running at http://localhost:${PORT}`);
});
