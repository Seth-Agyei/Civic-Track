// Import the Express application
import api from './api.js';

// Import the database connection to test
import { testConnection } from './libraries/DBConnections.js';

// Import the function that defines model associations
import { setAssociations } from './db/models/associations.js';

// Import the application configuration
import { config } from './config/config.js';

// Immediately Invoked Function Expression (IIFE) to run the server
(async () => {
  try {
    // Register all model associations
    setAssociations();

    // Test the database connection before starting the server
    await testConnection();

    // Start the API server
    api.listen(config.apiPort, () => {
      // Log the server start information
      console.log(`CivicTrack API running at http://localhost:${config.apiPort}`);
    });
  } catch (error) {
    // Handle errors that prevent the server from starting
    console.error('Unable to start CivicTrack API:', error);
    process.exit(1);
  }
})();
