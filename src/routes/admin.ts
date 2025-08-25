import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { verifyAdminToken } from '../middleware/auth';
import { User, Event, ForumPost } from '../models';
import { Logger } from '../utils/logger';

const router = express.Router();

// Middleware for validating admin
const adminAuth = (req: Request, res: Response, next: NextFunction) => {
  const token = req.headers['authorization'];
  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }
  try {
    const isAdmin = verifyAdminToken(token);
    if (!isAdmin) {
      return res.status(403).json({ error: 'Forbidden' });
    }
    next();
  } catch (error) {
    Logger.error('Admin authentication failed', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};

// GET /admin/users - List all users
router.get('/users', adminAuth, async (req: Request, res: Response) => {
  try {
    const users = await User.findAll();
    res.json(users);
  } catch (error) {
    Logger.error('Failed to fetch users', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// DELETE /admin/users/:id - Delete a user
router.delete('/users/:id', [adminAuth, param('id').isInt()], async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    await user.destroy();
    res.status(204).send();
  } catch (error) {
    Logger.error('Failed to delete user', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// GET /admin/events - List all events
router.get('/events', adminAuth, async (req: Request, res: Response) => {
  try {
    const events = await Event.findAll();
    res.json(events);
  } catch (error) {
    Logger.error('Failed to fetch events', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// DELETE /admin/events/:id - Delete an event
router.delete('/events/:id', [adminAuth, param('id').isInt()], async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  try {
    const event = await Event.findByPk(req.params.id);
    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }
    await event.destroy();
    res.status(204).send();
  } catch (error) {
    Logger.error('Failed to delete event', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// GET /admin/forums - List all forum posts
router.get('/forums', adminAuth, async (req: Request, res: Response) => {
  try {
    const posts = await ForumPost.findAll();
    res.json(posts);
  } catch (error) {
    Logger.error('Failed to fetch forum posts', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// DELETE /admin/forums/:id - Delete a forum post
router.delete('/forums/:id', [adminAuth, param('id').isInt()], async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  try {
    const post = await ForumPost.findByPk(req.params.id);
    if (!post) {
      return res.status(404).json({ error: 'Forum post not found' });
    }
    await post.destroy();
    res.status(204).send();
  } catch (error) {
    Logger.error('Failed to delete forum post', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

export default router;
