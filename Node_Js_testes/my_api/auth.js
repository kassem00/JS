import { users_array, JsonHandlerWithStatueCode } from './api.js';
import jwt from 'jsonwebtoken';

// Secret key for JWT (store in .env in production)
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

// Middleware to authenticate JWT from HTTP-only cookie
export const authenticateToken = (req, res, next) => {
  const cookies = req.headers.cookie;

  if (!cookies) {
    JsonHandlerWithStatueCode(req, res, 401, { Error: 'No cookies provided' });
    return;
  }
  console.log(cookies);
  const token = cookies.split('; ').find(row => row.startsWith('jwt='))?.split('=')[1];
  console.log(token);
  if (!token) {
    JsonHandlerWithStatueCode(req, res, 401, { Error: 'Access denied, no token' });
    return;
  }

  try {
    const verified = jwt.verify(token, JWT_SECRET);
    console.log(jwt.verify(token, JWT_SECRET));
    req.user = verified; // Attach user data to request 
    console.log(jwt.verify(token, JWT_SECRET));

    next();
  } catch (err) {
    JsonHandlerWithStatueCode(req, res, 403, { Error: 'Invalid token' });
  }
};

