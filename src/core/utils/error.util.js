import { ApiError } from './apiError.util.js';
import httpStatus from 'http-status';

/**
 * Throws an HTTP error.
 * @param {number} statusCode - HTTP status code (e.g. 404, 401)
 * @param {string} message - Error message
 * @param {object} [details] - Additional error context (optional)
 * @returns {HttpError}
 */
export const throwError = (statusCode = httpStatus.INTERNAL_SERVER_ERROR, message) => {
  message = message || httpStatus[statusCode] || 'Something went wrong';
  throw new ApiError(statusCode, message);
};

/**
 * Quickly create a 404 Not Found error
 */
export const notFound = (message = 'Resource not found') => throwError(404, message);

/**
 * Quickly create a 401 Unauthorized error
 */
export const unauthorized = (message = 'Unauthorized') => throwError(401, message);

/**
 * Quickly create a 403 Forbidden error
 */
export const forbidden = (message = 'Forbidden') => throwError(403, message);

/**
 * Quickly create a 400 Bad Request error
 */
export const badRequest = (message = 'Bad request') => throwError(400, message);
