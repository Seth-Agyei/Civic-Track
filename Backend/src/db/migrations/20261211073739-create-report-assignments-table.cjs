/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // UP - create the 'report_assignments' table
    await queryInterface.createTable('report_assignments', {
      id: {
        type: Sequelize.BIGINT,
        allowNull: false,
        primaryKey: true,
        unique: true,
        autoIncrement: true,
      },
      report_id: {
        type: Sequelize.BIGINT,
        allowNull: false,
      },
      assign_to: {
        type: Sequelize.BIGINT,
        allowNull: false,
      },
      assign_by: {
        type: Sequelize.BIGINT,
        allowNull: false,
      },
      assign_at: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      note: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('report_assignments');
  },
};