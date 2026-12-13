
// Import the Sequelize instance from the database connection library
import { sequelize } from '../../libraries/DBConnections.js';

// Import DataTypes from sequelize to define column types
import { DataTypes } from 'sequelize';

// Define the name of the reports table
export const REPORT_TABLE = 'reports';

// Define the reports model
export const Report = sequelize.define(
  REPORT_TABLE,
  {
    // Define the id column
    id: {
      type: DataTypes.BIGINT,
      allowNull: false,
      primaryKey: true,
      unique: true,
      autoIncrement: true,
    },

    // User ID
    userId: {
      type: DataTypes.BIGINT,
      allowNull: false,
      field: 'user_id',
    },

    // Category ID
    categoryId: {
      type: DataTypes.BIGINT,
      allowNull: false,
      field: 'category_id',
    },

    // Report title
    title: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },

    // Report description
    description: {
      type: DataTypes.TEXT,
      allowNull: false,
    },

    // Report latitude
    latitude: {
      type: DataTypes.DECIMAL(10, 7),
      allowNull: true,
    },

    // Report longitude
    longitude: {
      type: DataTypes.DECIMAL(10, 7),
      allowNull: true,
    },

    // Report location
    location: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },

    // Region
    region: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },

    // District
    district: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },

    // Nearby landmark
    landmark: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },

    // Report status
    status: {
      type: DataTypes.STRING(30),
      allowNull: false,
    },

    // Creation date
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
      field: 'created_at',
    },

    // Last update date
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
      field: 'updated_at',
    },
  },
  {
    sequelize,
    tableName: REPORT_TABLE,
    modelName: 'reports',
    timestamps: true,
  }
);
