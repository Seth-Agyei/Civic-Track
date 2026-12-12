/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // UP - create the 'categories' table
    await queryInterface.createTable('categories', {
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
        type: Sequelize.STRING(50),
        allowNull: false,
        unique: true,
      },

      // Define the 'description' column
      description: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },

      // Define the 'department_id' column
      department_id: {
        type: Sequelize.BIGINT,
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

  // DOWN - delete the 'categories' table
  async down(queryInterface) {
    await queryInterface.dropTable('categories');
  },
};