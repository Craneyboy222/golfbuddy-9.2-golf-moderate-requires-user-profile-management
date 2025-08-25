import { Request, Response } from 'express';
import { Pool } from 'pg';
import { logger } from '../utils/logger';

const pool = new Pool();

export const createOrder = async (req: Request, res: Response) => {
  try {
    const { userId, productId, quantity } = req.body;
    const result = await pool.query(
      'INSERT INTO Orders (user_id, product_id, quantity) VALUES ($1, $2, $3) RETURNING id',
      [userId, productId, quantity]
    );
    res.status(201).json({ orderId: result.rows[0].id });
  } catch (error) {
    logger.error('Error creating order', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};