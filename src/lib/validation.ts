import * as Joi from 'joi';

export const userValidationSchema = Joi.object({
  name: Joi.string().min(3).max(100).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(8).required(),
  skill_level: Joi.number().integer().min(1).max(10).required(),
  location: Joi.string().max(100).required(),
  profile_visibility: Joi.boolean()
});

export class ValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ValidationError';
  }
}