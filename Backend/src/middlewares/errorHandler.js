
import { ValidationError, UniqueConstraintError } from 'sequelize';
import Boom from '@hapi/boom';
import { config } from '../config/config.js';

// Middleware to pass errors to the next error handler
export const logError = (err, req, res, next) => {
  console.error(err);
  next(err);
};

// Middleware to handle Boom errors
export const boomErrorHandler = (err, req, res, next) => {
  if (Boom.isBoom(err)) {
    return res
      .status(err.output.statusCode)
      .json(err.output.payload);
  }

  next(err);
};

// Middleware to handle Sequelize errors
export const ORMErrorHandler = (err, req, res, next) => {
  if (err instanceof UniqueConstraintError) {
    return res.status(409).json({
      statusCode: 409,
      message: 'A record with this information already exists.',
    });
  }

  if (err instanceof ValidationError) {
    return res.status(400).json({
      statusCode: 400,
      message: 'Validation failed.',
      errors: err.errors,
    });
  }

  next(err);
};

// General error-handling middleware
export const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;

  res.status(statusCode).json({
    status: 'error',
    message: statusCode === 500
      ? 'Internal Server Error'
      : err.message,
    ...(config.env === 'development' && {
      stack: err.stack,
    }),
  });
};
