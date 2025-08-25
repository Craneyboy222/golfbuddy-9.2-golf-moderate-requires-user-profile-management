import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { authenticateToken } from '../middleware/authMiddleware';
import { UserController } from '../controllers/UserController';
import { Logger } from '../utils/Logger';

const router = express.Router();
const userController = new UserController();

// Middleware for error handling
const handleErrors = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    Logger.error('Validation failed', { errors: errors.array() });
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// POST /api/register - Register a new user
router.post(
  '/register',
  [
    body('name').isString().withMessage('Name is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long')
  ],
  handleErrors,
  async (req: Request, res: Response) => {
    try {
      const user = await userController.registerUser(req.body);
      res.status(201).json(user);
    } catch (error) {
      Logger.error('Error registering user', { error });
      res.status(500).json({ message: 'Internal server error' });
    }
  }
);

// POST /api/login - Authenticate a user
router.post(
  '/login',
  [
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').notEmpty().withMessage('Password is required')
  ],
  handleErrors,
  async (req: Request, res: Response) => {
    try {
      const token = await userController.authenticateUser(req.body);
      res.status(200).json({ token });
    } catch (error) {
      Logger.error('Error logging in user', { error });
      res.status(401).json({ message: 'Unauthorized' });
    }
  }
);

// GET /api/user/:id - Get user profile
router.get(
  '/user/:id',
  [param('id').isUUID().withMessage('Valid user ID is required')],
  handleErrors,
  authenticateToken,
  async (req: Request, res: Response) => {
    try {
      const user = await userController.getUserById(req.params.id);
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }
      res.status(200).json(user);
    } catch (error) {
      Logger.error('Error fetching user', { error });
      res.status(500).json({ message: 'Internal server error' });
    }
  }
);

// PUT /api/user/:id - Update user profile
router.put(
  '/user/:id',
  [
    param('id').isUUID().withMessage('Valid user ID is required'),
    body('name').optional().isString(),
    body('email').optional().isEmail(),
    body('skill_level').optional().isInt({ min: 1, max: 10 })
  ],
  handleErrors,
  authenticateToken,
  async (req: Request, res: Response) => {
    try {
      const updatedUser = await userController.updateUser(req.params.id, req.body);
      res.status(200).json(updatedUser);
    } catch (error) {
      Logger.error('Error updating user', { error });
      res.status(500).json({ message: 'Internal server error' });
    }
  }
);

export default router;
