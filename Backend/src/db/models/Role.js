
// Import the Sequelize instance from the database connection library
import { sequelize } from '../../libraries/DBConnections.js';

// Import DataTypes from sequelize to define column types
import { DataTypes } from 'sequelize';

// Define the name of the roles table
export const ROLE_TABLE = 'roles';

// Define the roles model
export const Role = sequelize.define(
  ROLE_TABLE,
  {
    // Define the id column
    id: {
      type: DataTypes.BIGINT,
      allowNull: false,
      primaryKey: true,
      unique: true,
      autoIncrement: true,
    },

    // Role name
    name: {
      type: DataTypes.STRING(40),
      allowNull: false,
      unique: true,
    },

    // Role description
    description: {
      type: DataTypes.STRING(255),
      allowNull: true,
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
    tableName: ROLE_TABLE,
    modelName: 'roles',
    timestamps: true,
    underscored: true,
  }
);
