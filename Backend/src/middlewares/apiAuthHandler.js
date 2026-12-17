
 // Import Boom for HTTP-friendly error objects
import Boom from '@hapi/boom';

// Import the centralized API configuration
import { config } from '../config/config.js';

// Middleware to check whether the provided API key is valid
export const checkAPIkey = (req, res, next) => {
  // Extract the API key from the request headers
  const apiKey = req.headers['apikey'];

  // Get the expected API key from the server configuration
  const expectedKey = config.apikey;

  // Check whether the API key is configured on the server
  if (!expectedKey) {
    return next(
      Boom.internal('API key is not configured on the server')
    );
  }

  // Check whether the supplied API key is valid
  if (
    typeof apiKey !== 'string' ||
    apiKey !== expectedKey
  ) {
    return next(
      Boom.unauthorized('Invalid or missing API key')
    );
  }

  // API key is valid; continue to the next middleware
  return next();
};
