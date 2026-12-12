/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // UP - create the 'department_personnels' table
    await queryInterface.createTable('department_personnels', {
      // Define the 'user_id' column
      user_id: {
        type: Sequelize.BIGINT,
        allowNull: false,
        primaryKey: true,
        unique: true,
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
    });
  },

  // DOWN - delete the 'department_personnels' table
  async down(queryInterface) {
    await queryInterface.dropTable('department_personnels');
  },
};