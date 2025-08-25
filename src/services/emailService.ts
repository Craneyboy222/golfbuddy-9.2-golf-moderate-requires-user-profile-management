import nodemailer from 'nodemailer';
import { logger } from '../utils/logger';

const transporter = nodemailer.createTransport({
  host: 'smtp.example.com',
  port: 587,
  secure: false,
  auth: {
    user: 'your_email@example.com',
    pass: 'your_email_password'
  }
});

export const sendEmail = async (to: string, subject: string, text: string) => {
  try {
    await transporter.sendMail({ from: 'no-reply@example.com', to, subject, text });
    logger.info(`Email sent to ${to}`);
  } catch (error) {
    logger.error('Error sending email', error);
  }
};