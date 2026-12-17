
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // UP - create the 'users' table
    await queryInterface.createTable('users', {
      // Define the 'id' column
      id: {
        // BIGINT type
        type: Sequelize.BIGINT,
        // This field cannot be null
        allowNull: false,
        // Primary key
        primaryKey: true,
        // Must be unique
        unique: true,
        // Automatically increment the ID
        autoIncrement: true,
      },

      // Define the 'role_id' column
      role_id: {
        // BIGINT type
        type: Sequelize.BIGINT,
        // This field cannot be null
        allowNull: false,
      },

      // Define the 'first_name' column
      first_name: {
        // VARCHAR(100) type
        type: Sequelize.STRING(100),
        // This field cannot be null
        allowNull: false,
      },

      // Define the 'last_name' column
      last_name: {
        // VARCHAR(100) type
        type: Sequelize.STRING(100),
        // This field cannot be null
        allowNull: false,
      },

      // Define the 'email' column
      email: {
        // VARCHAR(255) type
        type: Sequelize.STRING(255),
        // This field cannot be null
        allowNull: false,
        // Must be unique
        unique: true,
      },

      // Define the 'password_hash' column
      password_hash: {
        // VARCHAR(255) type
        type: Sequelize.STRING(255),
        // This field cannot be null
        allowNull: false,
      },

      // Define the 'phone_number' column
      phone_number: {
        // VARCHAR(20) type
        type: Sequelize.STRING(20),
        // This field cannot be null
        allowNull: false,
      },

      // Define the 'status' column
        status: {
      // VARCHAR(20) type
        type: Sequelize.STRING(20),
      // This field cannot be null
         allowNull: false,
      // New users are active by default
          defaultValue: 'active',
},

      // Define the 'created_at' column
      created_at: {
        // TIMESTAMPTZ type
        type: Sequelize.DATE,
        // This field cannot be null
        allowNull: false,
        // Default value is the current timestamp
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },

      // Define the 'updated_at' column
      updated_at: {
        // TIMESTAMPTZ type
        type: Sequelize.DATE,
        // This field cannot be null
        allowNull: false,
        // Default value is the current timestamp
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
    });
  },

  async down(queryInterface) {
    // DOWN - drop the 'users' table
    await queryInterface.dropTable('users');
  },
};
