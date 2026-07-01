const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');

// POST /auth/register — Create a new user account
router.post('/register', async (req, res) => {
  try {
    const { email, password } = req.body;

    // TODO: Validate email and password
    // TODO: Check if user already exists
    // TODO: Hash password with bcryptjs
    // TODO: Store user in database / in-memory store
    // TODO: Return the created user (with id, without password)

    throw new Error('TODO: implement register');
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /auth/login — Authenticate and return a JWT
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // TODO: Find user by email
    // TODO: Compare password with stored hash using bcryptjs
    // TODO: Generate JWT with jsonwebtoken (sign with JWT_SECRET)
    // TODO: Return the token

    throw new Error('TODO: implement login');
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /auth/profile — Return the authenticated user's profile
router.get('/profile', authMiddleware, (req, res) => {
  // TODO: Return the user attached by the auth middleware
  res.json({ message: 'Profile' });
});

module.exports = router;
