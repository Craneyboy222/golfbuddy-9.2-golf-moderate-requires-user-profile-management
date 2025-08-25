import { Request, Response } from 'express';

const healthCheck = (req: Request, res: Response): void => {
  res.status(200).json({ status: 'OK' });
};

export { healthCheck };