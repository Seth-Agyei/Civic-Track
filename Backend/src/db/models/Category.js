
// Import the Sequelize instance from the database connection library
import { sequelize } from '../../libraries/DBConnections.js';

// Import DataTypes from sequelize to define column types
import { DataTypes } from 'sequelize';

// Define the name of the categories table
export const CATEGORY_TABLE = 'categories';

// Define the categories model
export const Category = sequelize.define(
  CATEGORY_TABLE,
  {
    // Define the id column
    id: {
      type: DataTypes.BIGINT,
      allowNull: false,
      primaryKey: true,
      unique: true,
      autoIncrement: true,
    },

    // Category name
    name: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true,
    },

    // Category description
    description: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },

    // Department ID
    departmentId: {
      type: DataTypes.BIGINT,
      allowNull: false,
      field: 'department_id',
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
    tableName: CATEGORY_TABLE,
    modelName: 'categories',
    timestamps: true,
  }
);
