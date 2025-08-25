/* Validation types */

/**
 * Validation result for a field.
 */
export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}

/**
 * Validation function signature.
 */
export type Validator<T> = (value: T) => ValidationResult;
