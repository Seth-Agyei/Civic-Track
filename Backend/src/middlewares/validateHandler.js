
// Import the Boom library for HTTP-friendly error objects
import Boom from '@hapi/boom';

// Middleware for validating request data against a Joi schema
export const validatorHandler = (schema, property) => {
  // Return an Express middleware function
  return (req, res, next) => {
    // Extract the data from the specified request property
    const data = req[property] ?? {};

    // Validate the data against the Joi schema
    const { error } = schema.validate(data, {
      abortEarly: false,
    });

    // If validation fails, forward a 400 error
    if (error) {
      return next(Boom.badRequest(error.message));
    }

    // If validation succeeds, continue to the next middleware
    return next();
  };
};
