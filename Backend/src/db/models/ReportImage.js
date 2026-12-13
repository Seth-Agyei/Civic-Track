
// Import the Sequelize instance from the database connection library
import { sequelize } from '../../libraries/DBConnections.js';

// Import DataTypes from sequelize to define column types
import { DataTypes } from 'sequelize';

// Define the name of the report_images table
export const REPORT_IMAGE_TABLE = 'report_images';

// Define the report images model
export const ReportImage = sequelize.define(
  REPORT_IMAGE_TABLE,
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

    // Image URL
    imageUrl: {
      type: DataTypes.STRING(255),
      allowNull: false,
      field: 'image_url',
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
    tableName: REPORT_IMAGE_TABLE,
    modelName: 'report_images',
    timestamps: false,
  }
);
