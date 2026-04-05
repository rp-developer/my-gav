import { ApiResponse, ResponseStatus } from '@/types';

/**
 * Build a consistent API response
 */
export function buildResponse<T = any>(
  status: ResponseStatus,
  data?: T,
  message?: string,
  path?: string
): ApiResponse<T> {
  return {
    status,
    message,
    data,
    timestamp: new Date().toISOString(),
    path,
  };
}
