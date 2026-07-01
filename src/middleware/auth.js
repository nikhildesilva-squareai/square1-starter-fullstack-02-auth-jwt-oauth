const jwt = require('jsonwebtoken');

/**
 * JWT authentication middleware.
 * Verifies the token from the Authorization header and attaches
 * the decoded payload to req.user.
 */
function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ error: 'No token provided' });
  }

  // TODO: Extract the token from the Authorization header (Bearer <token>)
  // TODO: Verify the token using jwt.verify() with process.env.JWT_SECRET
  // TODO: Attach the decoded payload to req.user
  // TODO: Call next() on success

  throw new Error('TODO: implement JWT verification');
}

module.exports = authMiddleware;
