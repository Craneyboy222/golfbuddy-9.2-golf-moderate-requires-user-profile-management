import { body, param, query, validationResult } from 'express-validator';

export const validateUserProfile = [
  body('name').isString().withMessage('Name must be a string'),
  body('email').isEmail().withMessage('Invalid email format'),
  body('skill_level').isIn(['beginner', 'intermediate', 'advanced']).withMessage('Invalid skill level'),
];

export const validateEventCreation = [
  body('event_name').isString().withMessage('Event name must be a string'),
  body('event_date').isISO8601().toDate().withMessage('Invalid date format'),
];

export const checkValidationResult = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};
