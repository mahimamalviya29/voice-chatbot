const pool = require('../config/db');
const jwt = require('jsonwebtoken');

exports.login = async (req, res) => {
  const { username, password } = req.body;
  const [rows] = await pool.query('SELECT * FROM users WHERE username = ? AND password = ?', [username, password]);
  if (rows.length === 0) return res.status(401).send('Invalid credentials');
  const token = jwt.sign({ id: rows[0].id, username }, process.env.JWT_SECRET, { expiresIn: '1h' });
  res.json({ token });
};

exports.chat = async (req, res) => {
  const { message } = req.body;
  const reply = `You said: ${message}`;
  res.json({ reply });
};