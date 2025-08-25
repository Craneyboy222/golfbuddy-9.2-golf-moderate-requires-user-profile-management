import Stripe from 'stripe';

const stripe = new Stripe('your-stripe-secret-key', { apiVersion: '2020-08-27' });

export const paymentService = {
  createPaymentIntent: async (amount: number, currency: string) => {
    try {
      return await stripe.paymentIntents.create({
        amount,
        currency
      });
    } catch (error) {
      console.error(`Payment intent error: ${error.message}`);
      throw error;
    }
  }
};