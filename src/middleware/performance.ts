import { Request, Response, NextFunction } from 'express';
import { setCache, getCache } from '../services/cache';

export const apiResponseCache = (expiry: number) => async (req: Request, res: Response, next: NextFunction) => {
  const key = req.originalUrl;
  const cachedResponse = await getCache(key);

  if (cachedResponse) {
    return res.json(cachedResponse);
  }

  res.sendResponse = res.json;
  res.json = async (body: any) => {
    await setCache(key, body, expiry);
    res.sendResponse(body);
  };

  next();
};