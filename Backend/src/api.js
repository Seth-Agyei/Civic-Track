// Import necessary modules and dependencies
// Express framework for creating the api
import express from 'express';
// Middleware to cross origins request
import cors from 'cors';
// Middleware for logging HTTP requests
import morgan from 'morgan';
// Import the configuration module
import { config } from './config/config.js';
//import routerAPI
import routerAPI from './routes/index.js';

// Import error-handling middleware
import {
  logError,
  boomErrorHandler,
  ORMErrorHandler,
  errorHandler,
} from './middlewares/errorHandler.js';

import notFound from './middlewares/notFound.js';





// Create the API with Express.js
const api = express();


// Trust proxy: number of proxy hops in front of the API (e.g. the Next.js
// server = 1). Express then derives req.ip from X-Forwarded-For, which the
// rate limiters use as their key. Only enabled when TRUST_PROXY_HOPS is set,
// so local development (API called directly) keeps req.ip as the socket IP.
// Never use `true`: clients could then spoof X-Forwarded-For and dodge the
// limiters. This must be set BEFORE any middleware that reads req.ip.
if (config.trustProxyHops > 0) {
  api.set('trust proxy', config.trustProxyHops);
}


// -----------------------------------------------------------------------------
// Use Middlewares
// -----------------------------------------------------------------------------
// HTTP request logger middleware
api.use(morgan('dev'));

// Configure CORS to allow requests from the configured frontend origin.
// Mounted before the body parsers and the routers so preflight OPTIONS
// requests (which carry no apikey/Authorization headers) are answered here
// and never reach checkApiKey.
api.use(cors({
  origin: config.corsOrigin,
  allowedHeaders: ['Content-Type', 'Authorization', 'apikey'],
  // Headers the browser is allowed to read from the response:
  // - X-Access-Token: the rotated JWT
  // - Retry-After / RateLimit: rate-limit info on 429 responses
  exposedHeaders: ['X-Access-Token', 'Retry-After', 'RateLimit'],
}));


// Middleware to parse URL-encoded data
api.use(express.urlencoded({ extended: false }));

// Middleware to parse JSON request bodies
api.use(express.json());



// Health-check endpoint to verify that the CivicTrack API is running
api.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'CivicTrack API is running',
  });
});

//register router routes
routerAPI(api);


// Handle requests to non-existing routes
api.use(notFound);




// Use custom error handling middlewares
// Error-handling middleware
api.use(logError);
api.use(boomErrorHandler);
api.use(ORMErrorHandler);
api.use(errorHandler);

// Export the Express application
export default api;
