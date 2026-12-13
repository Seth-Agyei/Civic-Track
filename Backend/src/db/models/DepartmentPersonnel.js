
// Import the Sequelize instance from the database connection library
import { sequelize } from '../../libraries/DBConnections.js';

// Import DataTypes from sequelize to define column types
import { DataTypes } from 'sequelize';

// Define the name of the department_personnels table
export const DEPARTMENT_PERSONNEL_TABLE = 'department_personnels';

// Define the department personnels model
export const DepartmentPersonnel = sequelize.define(
  DEPARTMENT_PERSONNEL_TABLE,
  {
    // Define the user_id column
    userId: {
      type: DataTypes.BIGINT,
      allowNull: false,
      primaryKey: true,
      unique: true,
      field: 'user_id',
    },

    // Define the department_id column
    departmentId: {
      type: DataTypes.BIGINT,
      allowNull: false,
      field: 'department_id',
    },

    // Define the created_at column
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
      field: 'created_at',
    },
  },
  {
    sequelize,
    tableName: DEPARTMENT_PERSONNEL_TABLE,
    modelName: 'department_personnels',
    timestamps: false,
  }
);
