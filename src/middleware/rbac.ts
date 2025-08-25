import { Request, Response, NextFunction } from 'express';
import { Role } from '../types/security';

export const checkRole = (roles: Role[]) => (req: Request, res: Response, next: NextFunction) => {
  if (!req.user || !roles.includes(req.user.role)) {
    return res.sendStatus(403);
  }
  next();
};