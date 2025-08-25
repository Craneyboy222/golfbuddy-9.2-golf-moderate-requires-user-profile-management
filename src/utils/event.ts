import { query } from './connectionPool';
import { logError } from './logger';

export const createEvent = async (organizerId: number, eventName: string, eventDate: Date, location: string, description: string) => {
  try {
    const result = await query('INSERT INTO Events (organizer_id, event_name, event_date, location, description) VALUES ($1, $2, $3, $4, $5) RETURNING id', [organizerId, eventName, eventDate, location, description]);
    console.log('Event created with ID:', result.rows[0].id);
    return result.rows[0].id;
  } catch (error) {
    logError('Create Event Error', error);
  }
};