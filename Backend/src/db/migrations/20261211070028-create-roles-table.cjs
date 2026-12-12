/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // UP - create the 'roles' table
    await queryInterface.createTable('roles', {
      // Define the 'id' column
      id: {
        // Big integer type
        type: Sequelize.BIGINT,
        // This field cannot be null
        allowNull: false,
        // Primary key
        primaryKey: true,
        // Must be unique
        unique: true,
        // Auto increment value
        autoIncrement: true,
      },

      // Role name (e.g. 'Administrator', 'Department Personnel', 'citizen')
      name: {
        type: Sequelize.STRING(40),
        allowNull: false,
        unique: true,
      },

      // Role description
      description: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },

      // Creation date
      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },

      // Last update date
      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('roles');
  },
};