import { Request, Response, NextFunction } from 'express';
import { User } from '../models/User';
import { Role } from '../models/Role';

export const adminService = {
  getUsers: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const users = await User.findAll();
      res.status(200).json(users);
    } catch (error) {
      next(error);
    }
  },

  updateUserRole: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { userId, role } = req.body;
      const user = await User.findByPk(userId);
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }
      await user.update({ role });
      res.status(200).json({ message: 'Role updated successfully' });
    } catch (error) {
      next(error);
    }
  }
};