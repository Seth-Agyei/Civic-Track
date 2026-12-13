
// Import the Sequelize instance from the database connection library
import { sequelize } from '../../libraries/DBConnections.js';

// Import DataTypes from sequelize to define column types
import { DataTypes } from 'sequelize';

// Define the name of the report_assignments table
export const REPORT_ASSIGNMENT_TABLE = 'report_assignments';

// Define the report assignments model
export const ReportAssignment = sequelize.define(
  REPORT_ASSIGNMENT_TABLE,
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

    // ID of the personnel receiving the assignment
    assignTo: {
      type: DataTypes.BIGINT,
      allowNull: false,
      field: 'assign_to',
    },

    // ID of the user making the assignment
    assignBy: {
      type: DataTypes.BIGINT,
      allowNull: false,
      field: 'assign_by',
    },

    // Assignment date
    assignAt: {
      type: DataTypes.DATE,
      allowNull: false,
      field: 'assign_at',
    },

    // Assignment note
    note: {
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
    tableName: REPORT_ASSIGNMENT_TABLE,
    modelName: 'report_assignments',
    timestamps: false,
  }
);
