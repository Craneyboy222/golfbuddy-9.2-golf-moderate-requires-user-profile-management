import { Request, Response, NextFunction } from 'express';
import { Analytics } from '../models/Analytics';

export const analyticsService = {
  trackEvent: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { eventType, userId, metadata } = req.body;
      await Analytics.create({ eventType, userId, metadata });
      res.status(200).json({ message: 'Event tracked successfully' });
    } catch (error) {
      next(error);
    }
  },

  getStatistics: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const stats = await Analytics.findAll();
      res.status(200).json(stats);
    } catch (error) {
      next(error);
    }
  }
};