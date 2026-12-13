
// Import the Sequelize instance from the database connection library
import { sequelize } from '../../libraries/DBConnections.js';

// Import DataTypes from sequelize to define column types
import { DataTypes } from 'sequelize';

// Define the name of the report_status_histories table
export const REPORT_STATUS_HISTORY_TABLE = 'report_status_histories';

// Define the report status histories model
export const ReportStatusHistory = sequelize.define(
  REPORT_STATUS_HISTORY_TABLE,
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

    // ID of the user who changed the status
    changeBy: {
      type: DataTypes.BIGINT,
      allowNull: false,
      field: 'change_by',
    },

    // Previous report status
    previousStatus: {
      type: DataTypes.STRING(30),
      allowNull: false,
      field: 'previous_status',
    },

    // New report status
    newStatus: {
      type: DataTypes.STRING(30),
      allowNull: false,
      field: 'new_status',
    },

    // Comment about the status change
    comment: {
      type: DataTypes.TEXT,
      allowNull: true,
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
    tableName: REPORT_STATUS_HISTORY_TABLE,
    modelName: 'report_status_histories',
    timestamps: false,
  }
);
