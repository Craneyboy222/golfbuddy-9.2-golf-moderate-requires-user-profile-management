/* Validation rules */

import { body, param } from 'express-validator';

export const registerValidationRules = [
  body('name').isString().notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long')
];

export const userProfileValidationRules = [
  param('id').isUUID().withMessage('Valid user ID is required'),
  body('skill_level').isInt({ min: 1, max: 5 }).withMessage('Skill level must be between 1 and 5')
];