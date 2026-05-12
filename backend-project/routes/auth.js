const express = require('express');
const bcrypt = require('bcryptjs');
const db = require('../db');

const router = express.Router();

// register a user
router.post('/register', async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password)
    return res.status(400).json({ message: 'username and password required' });

  // check duplicate
  db.query('select * from users where username = ?', [username], async (err, results) => {
    if (err) return res.status(500).json({ message: 'database error', error: err });
    if (results.length > 0)
      return res.status(409).json({ message: 'username already exists' });

    const hashed = await bcrypt.hash(password, 10);
    db.query('insert into users (username, password) values (?, ?)', [username, hashed], (err2) => {
      if (err2) return res.status(500).json({ message: 'failed to register user' });
      res.status(201).json({ message: 'user registered successfully' });
    });
  });
});

// login
router.post('/login', (req, res) => {
  const { username, password } = req.body;
  if (!username || !password)
    return res.status(400).json({ message: 'username and password required' });

  db.query('select * from users where username = ?', [username], async (err, results) => {
    if (err) return res.status(500).json({ message: 'database error' });
    if (results.length === 0)
      return res.status(401).json({ message: 'invalid credentials' });

    const user = results[0];
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ message: 'invalid credentials' });

    req.session.user = { id: user.user_id, username: user.username };
    res.json({ message: 'login successful', user: req.session.user });
  });
});

// logout
router.post('/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) return res.status(500).json({ message: 'logout failed' });
    res.json({ message: 'logged out successfully' });
  });
});

// check session
router.get('/me', (req, res) => {
  if (!req.session.user)
    return res.status(401).json({ message: 'not authenticated' });
  res.json({ user: req.session.user });
});

module.exports = router;
