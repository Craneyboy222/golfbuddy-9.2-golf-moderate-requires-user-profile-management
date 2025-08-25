import { Request, Response } from 'express';
import { Pool } from 'pg';
import { logger } from '../utils/logger';

const pool = new Pool();

export const createReview = async (req: Request, res: Response) => {
  try {
    const { productId, userId, rating, comment } = req.body;
    const result = await pool.query(
      'INSERT INTO Reviews (product_id, user_id, rating, comment) VALUES ($1, $2, $3, $4) RETURNING id',
      [productId, userId, rating, comment]
    );
    res.status(201).json({ reviewId: result.rows[0].id });
  } catch (error) {
    logger.error('Error creating review', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};