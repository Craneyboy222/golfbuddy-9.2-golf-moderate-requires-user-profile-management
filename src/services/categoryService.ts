import { Request, Response } from 'express';
import { Pool } from 'pg';
import { logger } from '../utils/logger';

const pool = new Pool();

export const createCategory = async (req: Request, res: Response) => {
  try {
    const { name } = req.body;
    const result = await pool.query('INSERT INTO Categories (name) VALUES ($1) RETURNING id', [name]);
    res.status(201).json({ categoryId: result.rows[0].id });
  } catch (error) {
    logger.error('Error creating category', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};