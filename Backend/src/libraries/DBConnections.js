
// Import the Sequelize constructor
import { Sequelize } from 'sequelize';

// Import config settings
import { config } from '../config/config.js';

// Create a new Sequelize instance
export const sequelize = new Sequelize(
  config.dbName,
  config.dbUser,
  config.dbPassword,
  {
    // Database connection settings
    host: config.dbHost,
    port: config.dbPort,
    dialect: config.dialect,

    // Enable SQL query logging in development only
    logging: config.env === 'production' ? false : console.log,

    // Set timezone to UTC
    dialectOptions: {
      timezone: '+00:00',

      // Enable SSL when DB_SSL=true
      ...(process.env.DB_SSL === 'true'
        ? {
            ssl: {
              require: true,
              rejectUnauthorized: false,
            },
          }
        : {}),
    },
  }
);

// Test database connection
export const testConnection = async () => {
  try {
    await sequelize.authenticate();

    console.log('Connection has been established successfully.');
  } catch (err) {
    console.error('Impossible to connect to the database:', err);

    throw err;
  }
};
