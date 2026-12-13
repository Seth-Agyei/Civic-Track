
// Import the Sequelize instance from the database connection library
import { sequelize } from '../../libraries/DBConnections.js';

// Import DataTypes from sequelize to define column types
import { DataTypes } from 'sequelize';

// Define the name of the notifications table
export const NOTIFICATION_TABLE = 'notifications';

// Define the notifications model
export const Notification = sequelize.define(
  NOTIFICATION_TABLE,
  {
    // Define the id column
    id: {
      type: DataTypes.BIGINT,
      allowNull: false,
      primaryKey: true,
      unique: true,
      autoIncrement: true,
    },

    // Report ID (optional)
    reportId: {
      type: DataTypes.BIGINT,
      allowNull: true,
      field: 'report_id',
    },

    // User ID receiving the notification
    userId: {
      type: DataTypes.BIGINT,
      allowNull: false,
      field: 'user_id',
    },

    // Notification title
    title: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },

    // Notification message
    message: {
      type: DataTypes.TEXT,
      allowNull: false,
    },

    // Notification read status
    isRead: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      field: 'is_read',
    },

    // Creation date
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
      field: 'created_at',
    },
  },
  {
    sequelize,
    tableName: NOTIFICATION_TABLE,
    modelName: 'notifications',
    timestamps: false,
  }
);
