import { Request, Response, NextFunction } from 'express';
import morgan from 'morgan';

const logger = morgan('combined');

export default logger;