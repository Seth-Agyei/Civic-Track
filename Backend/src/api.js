
// Import the database connection to test
import { testConnection } from './libraries/DBConnections.js';

// Import the function that defines model associations
import { setAssociations } from './db/models/associations.js';

// Register all model associations
setAssociations();

// Test the database connection
testConnection();
