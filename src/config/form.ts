/* Form configuration */

export const FORM_CONFIG = {
  validation: {
    email: /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/i, // Email validation regex
    passwordMinLength: 8, // Minimum length for passwords
    nameMaxLength: 50, // Maximum length for names
    descriptionMaxLength: 500, // Maximum length for descriptions
  },
  errorMessages: {
    required: 'This field is required.',
    invalidEmail: 'Please enter a valid email address.',
    weakPassword: 'Password must be at least 8 characters long.',
    nameTooLong: 'Name cannot exceed 50 characters.',
    descriptionTooLong: 'Description cannot exceed 500 characters.',
  },
};