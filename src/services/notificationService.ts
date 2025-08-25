import admin from 'firebase-admin';
import { logger } from '../utils/logger';

admin.initializeApp({
  credential: admin.credential.applicationDefault()
});

export const sendNotification = async (tokens: string[], message: string) => {
  try {
    const payload = { notification: { title: 'Notification', body: message } };
    const response = await admin.messaging().sendToDevice(tokens, payload);
    logger.info('Notification sent', response);
  } catch (error) {
    logger.error('Error sending notification', error);
  }
};