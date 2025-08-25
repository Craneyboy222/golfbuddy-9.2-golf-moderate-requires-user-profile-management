/* Environment variables */

import dotenv from 'dotenv';
dotenv.config();

export const ENVIRONMENT = process.env.NODE_ENV || 'development';
export const PORT = process.env.PORT || 3000;
export const DB_CONNECTION_STRING = process.env.DB_CONNECTION_STRING || '';
export const OAUTH_CLIENT_ID = process.env.OAUTH_CLIENT_ID || '';
export const OAUTH_CLIENT_SECRET = process.env.OAUTH_CLIENT_SECRET || '';
export const JWT_SECRET = process.env.JWT_SECRET || '';
export const AWS_S3_BUCKET = process.env.AWS_S3_BUCKET || '';
export const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY || '';
export const MICROSOFT_GRAPH_API_KEY = process.env.MICROSOFT_GRAPH_API_KEY || '';