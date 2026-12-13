/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // UP - create the 'report_status_histories' table
    await queryInterface.createTable('report_status_histories', {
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
      change_by: {
        type: Sequelize.BIGINT,
        allowNull: false,
      },
      previous_status: {
        type: Sequelize.STRING(30),
        allowNull: false,
      },
      new_status: {
        type: Sequelize.STRING(30),
        allowNull: false,
      },
      comment: {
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
    await queryInterface.dropTable('report_status_histories');
  },
};