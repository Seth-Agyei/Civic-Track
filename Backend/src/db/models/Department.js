
// Import the Sequelize instance from the database connection library
import { sequelize } from '../../libraries/DBConnections.js';

// Import DataTypes from sequelize to define column types
import { DataTypes } from 'sequelize';

// Define the name of the departments table
export const DEPARTMENT_TABLE = 'departments';

// Define the departments model
export const Department = sequelize.define(
  DEPARTMENT_TABLE,
  {
    // Define the id column
    id: {
      type: DataTypes.BIGINT,
      allowNull: false,
      primaryKey: true,
      unique: true,
      autoIncrement: true,
    },

    // Department name
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true,
    },

    // Department description
    description: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },

    // Department email
    email: {
      type: DataTypes.STRING(255),
      allowNull: false,
      validate: {
        isEmail: true,
      },
    },

    // Department phone number
    phoneNumber: {
      type: DataTypes.STRING(20),
      allowNull: false,
      field: 'phone_number',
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
    tableName: DEPARTMENT_TABLE,
    modelName: 'departments',
    timestamps: true,
    underscored: true,
  }
);
