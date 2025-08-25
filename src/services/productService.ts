import { Request, Response, NextFunction } from 'express';
import { Pool } from 'pg';
import jwt from 'jsonwebtoken';
import { check, validationResult } from 'express-validator';
import bcrypt from 'bcrypt';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// Helper function to handle errors
const handleError = (res: Response, error: any) => {
  console.error(error);
  res.status(500).json({ error: 'Internal Server Error' });
};

// User registration
export const registerUser = async (req: Request, res: Response) => {
  await check('email', 'Invalid email').isEmail().run(req);
  await check('password', 'Password is too short').isLength({ min: 6 }).run(req);

  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { name, email, password, skill_level, location } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);

  try {
    const result = await pool.query(
      'INSERT INTO Users (name, email, password, skill_level, location) VALUES ($1, $2, $3, $4, $5) RETURNING id',
      [name, email, hashedPassword, skill_level, location]
    );
    res.status(201).json({ userId: result.rows[0].id });
  } catch (error) {
    handleError(res, error);
  }
};

// User login
export const loginUser = async (req: Request, res: Response) => {
  await check('email', 'Invalid email').isEmail().run(req);
  await check('password', 'Password is required').notEmpty().run(req);

  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { email, password } = req.body;

  try {
    const result = await pool.query('SELECT * FROM Users WHERE email = $1', [email]);
    const user = result.rows[0];

    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET!, {
      expiresIn: '1h',
    });

    res.status(200).json({ token });
  } catch (error) {
    handleError(res, error);
  }
};

// Middleware for token verification
export const verifyToken = (req: Request, res: Response, next: NextFunction) => {
  const token = req.headers['authorization'];
  if (!token) {
    return res.status(403).json({ error: 'No token provided' });
  }

  jwt.verify(token, process.env.JWT_SECRET!, (err: any, decoded: any) => {
    if (err) {
      return res.status(401).json({ error: 'Failed to authenticate token' });
    }
    req.body.userId = decoded.userId;
    next();
  });
};

// Fetch user profile
export const getUserProfile = async (req: Request, res: Response) => {
  const userId = req.params.id;

  try {
    const result = await pool.query('SELECT * FROM Users WHERE id = $1', [userId]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }
    const { password, ...user } = result.rows[0]; // Exclude password from response
    res.status(200).json(user);
  } catch (error) {
    handleError(res, error);
  }
};

// Update user profile
export const updateUserProfile = async (req: Request, res: Response) => {
  const userId = req.params.id;
  const { name, skill_level, location, profile_visibility } = req.body;

  try {
    const result = await pool.query(
      'UPDATE Users SET name = $1, skill_level = $2, location = $3, profile_visibility = $4 WHERE id = $5 RETURNING *',
      [name, skill_level, location, profile_visibility, userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    const { password, ...updatedUser } = result.rows[0]; // Exclude password from response
    res.status(200).json(updatedUser);
  } catch (error) {
    handleError(res, error);
  }
};
