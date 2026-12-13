
// Import the Sequelize instance from the database connection library
import { sequelize } from '../../libraries/DBConnections.js';

// Import DataTypes from sequelize to define column types
import { DataTypes } from 'sequelize';

// Define the name of the comments table
export const COMMENT_TABLE = 'comments';

// Define the comments model
export const Comment = sequelize.define(
  COMMENT_TABLE,
  {
    // Define the id column
    id: {
      type: DataTypes.BIGINT,
      allowNull: false,
      primaryKey: true,
      unique: true,
      autoIncrement: true,
    },

    // Report ID
    reportId: {
      type: DataTypes.BIGINT,
      allowNull: false,
      field: 'report_id',
    },

    // User ID
    userId: {
      type: DataTypes.BIGINT,
      allowNull: false,
      field: 'user_id',
    },

    // Comment text
    comment: {
      type: DataTypes.TEXT,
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
    tableName: COMMENT_TABLE,
    modelName: 'comments',
    timestamps: true,
  }
);
