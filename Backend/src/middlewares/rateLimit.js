
import rateLimit, { ipKeyGenerator } from 'express-rate-limit';

// Function to create a consistent HTTP 429 response
const tooManyRequests = (message) => (req, res) =>
  res.status(429).json({
    success: false,
    message,
    error: 'TOO_MANY_REQUESTS',
  });

// Function to normalize values, especially email addresses
const normalize = (value) =>
  typeof value === 'string' ? value.trim().toLowerCase() : '';

// Shared rate-limiter configuration
const baseOptions = {
  standardHeaders: 'draft-7',
  legacyHeaders: false,
};

// Define time windows in milliseconds
const FIFTEEN_MINUTES = 15 * 60 * 1000;
const ONE_HOUR = 60 * 60 * 1000;

// ------------------------------- Login ---------------------------------------

// Limit login attempts from the same IP address
// Only unsuccessful login attempts count towards the limit
export const loginIpLimiter = rateLimit({
  ...baseOptions,
  windowMs: FIFTEEN_MINUTES,
  limit: 30,
  skipSuccessfulRequests: true,
  handler: tooManyRequests(
    'Too many login attempts. Please try again later.'
  ),
});

// Limit login attempts from the same IP address and email combination
// This provides additional protection against password guessing
export const loginAccountLimiter = rateLimit({
  ...baseOptions,
  windowMs: FIFTEEN_MINUTES,
  limit: 5,
  skipSuccessfulRequests: true,
  keyGenerator: (req) =>
    `${ipKeyGenerator(req.ip)}|${normalize(req.body?.email)}`,
  handler: tooManyRequests(
    'Too many login attempts. Please try again later.'
  ),
});

// --------------------------- Reset Password ----------------------------------

// Limit password-reset requests from the same IP address
// Every request counts, whether successful or unsuccessful
export const resetPasswordIpLimiter = rateLimit({
  ...baseOptions,
  windowMs: ONE_HOUR,
  limit: 10,
  handler: tooManyRequests(
    'Too many password reset attempts. Please try again later.'
  ),
});

// Limit password-reset requests from the same IP address and email combination
// Every request counts, whether successful or unsuccessful
export const resetPasswordAccountLimiter = rateLimit({
  ...baseOptions,
  windowMs: ONE_HOUR,
  limit: 3,
  keyGenerator: (req) =>
    `${ipKeyGenerator(req.ip)}|${normalize(req.body?.email)}`,
  handler: tooManyRequests(
    'Too many password reset attempts. Please try again later.'
  ),
});
