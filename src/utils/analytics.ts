/* Analytics utilities */

export const trackEvent = (eventName: string, data: Record<string, any>): void => {
  console.log(`Event Tracked: ${eventName}`, data);
};

export const trackError = (error: Error, context: Record<string, any>): void => {
  console.error('Error Tracked:', {
    message: error.message,
    stack: error.stack,
    ...context
  });
};