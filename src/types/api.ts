/* API types */

/**
 * Standard API response format.
 */
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

/**
 * API error response format.
 */
export interface ApiError {
  success: false;
  error: string;
  code: number;
}
