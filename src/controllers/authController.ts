import { Request, Response } from 'express';
import AuthService from '../services/authService';
import { logger } from '../utils/logger';

const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;
    const token = await AuthService.login(email, password);
    if (!token) {
      res.status(401).json({ message: 'Invalid credentials' });
      return;
    }
    res.status(200).json({ token });
  } catch (error) {
    logger.error('Error during login', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export { login };