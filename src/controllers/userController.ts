import { Request, Response } from 'express';
import { body, validationResult } from 'express-validator';
import UserService from '../services/userService';
import { logger } from '../utils/logger';

const createUser = async (req: Request, res: Response): Promise<void> => {
  try {
    await body('email').isEmail().withMessage('Invalid email').run(req);
    await body('password').isLength({ min: 6 }).withMessage('Password too short').run(req);
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({ errors: errors.array() });
      return;
    }

    const user = await UserService.createUser(req.body);
    res.status(201).json(user);
  } catch (error) {
    logger.error('Error creating user', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

const getUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const user = await UserService.getUserById(req.params.id);
    if (!user) {
      res.status(404).json({ message: 'User not found' });
      return;
    }
    res.status(200).json(user);
  } catch (error) {
    logger.error('Error fetching user', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

const updateUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const user = await UserService.updateUser(req.params.id, req.body);
    if (!user) {
      res.status(404).json({ message: 'User not found' });
      return;
    }
    res.status(200).json(user);
  } catch (error) {
    logger.error('Error updating user', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export { createUser, getUser, updateUser };