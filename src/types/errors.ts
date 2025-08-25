/* Error types */

/**
 * Represents an application error.
 */
export class AppError extends Error {
  public code: number;

  constructor(message: string, code: number) {
    super(message);
    this.code = code;
    this.name = 'AppError';
  }
}

/**
 * Error codes enumeration.
 */
export enum ErrorCode {
  UNKNOWN_ERROR = 1000,
  VALIDATION_ERROR = 1001,
  AUTHENTICATION_ERROR = 1002,
  NOT_FOUND = 1003,
  PERMISSION_DENIED = 1004,
}
