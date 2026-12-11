/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // UP - create the 'reports' table
    await queryInterface.createTable('reports', {
      // Define the 'id' column
      id: {
        type: Sequelize.BIGINT,
        allowNull: false,
        primaryKey: true,
        unique: true,
        autoIncrement: true,
      },

      // Define the 'user_id' column
      user_id: {
        type: Sequelize.BIGINT,
        allowNull: false,
      },

      // Define the 'category_id' column
      category_id: {
        type: Sequelize.BIGINT,
        allowNull: false,
      },

      // Define the 'title' column
      title: {
        type: Sequelize.STRING(150),
        allowNull: false,
      },

      // Define the 'description' column
      description: {
        type: Sequelize.TEXT,
        allowNull: false,
      },

      // Define the 'latitude' column
      latitude: {
        type: Sequelize.DECIMAL(10, 7),
        allowNull: true,
      },

      // Define the 'longitude' column
      longitude: {
        type: Sequelize.DECIMAL(10, 7),
        allowNull: true,
      },

      // Define the 'location' column
      location: {
        type: Sequelize.STRING(255),
        allowNull: false,
      },

      // Define the 'region' column
      region: {
        type: Sequelize.STRING(100),
        allowNull: false,
      },

      // Define the 'district' column
      district: {
        type: Sequelize.STRING(100),
        allowNull: false,
      },

      // Define the 'landmark' column
      landmark: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },

      // Define the 'status' column
      status: {
        type: Sequelize.STRING(30),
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

  // DOWN - delete the 'reports' table
  async down(queryInterface) {
    await queryInterface.dropTable('reports');
  },
};