import { writeUserToFile } from './filedb.js'; // Assuming this exists
import http from 'http';
import jwt from 'jsonwebtoken';
import * as auth from './auth.js';


const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';


export const users_array = [
  { id: 1, name: 'kassem', password: 'hashedpassword1' }, // Replace with actual hashed passwords
  { id: 2, name: 'ahmed', password: 'hashedpassword2' },
  { id: 3, name: 'ali', password: 'hashedpassword3' },
  { id: 4, name: 'nour', password: 'hashedpassword4' },
];

// Logger middleware
export const logger = (req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
};

/// Utility to send JSON response with status code and optional headers
export const JsonHandlerWithStatueCode = (req, res, code, json, headers = {}) => {
  const defaultHeaders = { 'Content-Type': 'application/json' };
  res.writeHead(code, { ...defaultHeaders, ...headers }); // Merge default and custom headers
  res.end(JSON.stringify(json));
};


// Get all users
export const getAllUsersHandler = (req, res) => {

  JsonHandlerWithStatueCode(req, res, 200, users_array);

};

// Get user by ID
export const UserApi = (req, res) => {

  const id = parseInt(req.url.split('/')[3]);
  const user = users_array.find((u) => u.id === id);
  if (user) {
    JsonHandlerWithStatueCode(req, res, 200, user);
  } else {
    JsonHandlerWithStatueCode(req, res, 404, { Error: 'User Not Found' });
  }

};

// Error handler middleware
export function InternalServerErrorHandler(req, res, next) {
  try {
    next();
  } catch (error) {
    JsonHandlerWithStatueCode(req, res, 500, { Error: 'Internal Server Error' });
    console.error('Error:', error);
  }
}



// Create new user (for testing, no auth required here)
export const CreateNewUser = (req, res) => {

  let body = '';
  req.on('data', (chunk) => {
    body += chunk.toString();
  });
  req.on('end', () => {
    const newUser = JSON.parse(body);
    users_array.push(newUser); // In-memory storage
    writeUserToFile(body); // Persist to file (assuming this works)
    JsonHandlerWithStatueCode(req, res, 201, newUser);
  });

};

// Fallback handler
export const finalNext = (req, res) => {
  JsonHandlerWithStatueCode(req, res, 404, { Error: 'Not Found' });
};

// Login handler
export const loginHandler = (req, res) => {
  res.headers = { 'Content-Type': 'application/json' };
  let body = '';
  req.on('data', (chunk) => {
    console.log(body, typeof body);
    body += chunk.toString();

  });
  req.on('end', () => {
    console.log(JSON.parse(body));
    const { name, password } = JSON.parse(body);
    const user = users_array.find(u => u.name === name && u.password === password); // Replace with hashed comparison in production

    if (!user) {
      res.statusCode = 401;
      res.end({ Error: 'Invalid credentials' });
      return;
    }

    // Generate JWT
    const token = jwt.sign({ id: user.id, name: user.name }, JWT_SECRET, { expiresIn: '1h' });
    // res.statusCode = 200;
    // console.log({ 'Set-Cookie': `jwt=${token}; HttpOnly; Path=/; Max-Age=${60 * 60}; SameSite=Strict` });
    // res.end(JSON.stringify(
    //   { message: 'Login successful', userId: user.id },
    //   { 'Set-Cookie': `jwt=${token}; HttpOnly; Path=/; Max-Age=${60 * 60}; SameSite=Strict` }
    // ));
    const cookie = `jwt=${token}; HttpOnly; Path=/; Max-Age=${60 * 60}; SameSite=Strict`;

    res.writeHead(200, {
      'Content-Type': 'application/json',
      'Set-Cookie': cookie
    });
    res.end(JSON.stringify({ message: 'Login successful', userId: user.id }));

  });

};

// Protected cart route
export const cartHandler = (req, res) => {

  auth.authenticateToken(req, res, () => {
    JsonHandlerWithStatueCode(req, res, 200, { message: 'Welcome to your cart', user: req.user });
  });

};