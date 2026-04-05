/**
 * Enum for API response status codes
 */
export enum ResponseStatus {
  OK = 'Ok',
  ERROR = 'Error',
  PENDING = 'Pending',
  NOT_FOUND = 'Not Found',
  UNAUTHORIZED = 'Unauthorized',
}

/**
 * Standard API Response structure
 */
export interface ApiResponse<T = any> {
  status: ResponseStatus;
  message?: string;
  data?: T;
  timestamp: string;
  path?: string;
}
