// Import the Sequelize constructor
import { Sequelize } from 'sequelize';

// Import config settings
import { config } from '../config/config.js';

// Create a new instance of Sequelize with the provided credentials and options
export const sequelize = new Sequelize(
  config.dbName,
  config.dbUser,
  config.dbPassword,
  {
    // Specify the database host
    host: config.dbHost,
    // Specify the database port
    port: config.dbPort,
    // Specify the dialect as PostgreSQL
    dialect: config.dialect,
    // Enable logging of SQL queries to console
    logging: console.log,
    // Set the timezone to (UTC+0)
    dialectOptions: {
      timezone: '+00:00'
    }
  }
);


export const testConnection = async () => {
  try {
    // attempt to authenticate the connection
    await sequelize.authenticate();
    console.log('Connection has been established successfully.');
  } catch (err) {
    // Log an error message if the connections fails
    console.error('Impossible to connect the database:', err);


    // Pass the error back to the calling function
    throw err;

  }


};
