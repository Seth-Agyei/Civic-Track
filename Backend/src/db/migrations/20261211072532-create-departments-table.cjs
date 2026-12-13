/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // UP - create the 'departments' table
    await queryInterface.createTable('departments', {
      // Define the 'id' column
      id: {
        type: Sequelize.BIGINT,
        allowNull: false,
        primaryKey: true,
        unique: true,
        autoIncrement: true,
      },

      // Define the 'name' column
      name: {
        type: Sequelize.STRING(100),
        allowNull: false,
        unique: true,
      },

      // Define the 'description' column
      description: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },

      // Define the 'email' column
      email: {
        type: Sequelize.STRING(255),
        allowNull: false,
      },

      // Define the 'phone_number' column
      phone_number: {
        type: Sequelize.STRING(20),
        allowNull: false,
      },

      // Define the 'created_at' column
      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },

      // Define the 'updated_at' column
      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
    });
  },

  // DOWN - delete the 'departments' table
  async down(queryInterface) {
    await queryInterface.dropTable('departments');
  },
};