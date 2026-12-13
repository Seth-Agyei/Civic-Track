
'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.sequelize.query(`
      INSERT INTO categories
        (name, description, department_id, created_at, updated_at)
      SELECT
        category_seed.name,
        category_seed.description,
        department.id,
        NOW(),
        NOW()
      FROM (
        VALUES
          (
            'Potholes and damaged roads',
            'Reports of potholes and damaged road surfaces',
            'Roads and Bridges Department'
          ),
          (
            'Broken streetlights',
            'Reports of broken or faulty public streetlights',
            'Street Lighting Department'
          ),
          (
            'Water leaks and burst pipes',
            'Reports of leaking water pipes and burst water mains',
            'Water and Sewerage Department'
          ),
          (
            'Illegal dumping',
            'Reports of illegal waste disposal in public areas',
            'Waste Management Department'
          ),
          (
            'Damaged footbridges and pedestrian bridges',
            'Reports of damaged or unsafe pedestrian bridges',
            'Roads and Bridges Department'
          ),
          (
            'Damaged drainage systems',
            'Reports of damaged or blocked public drainage systems',
            'Drainage Department'
          ),
          (
            'Open or damaged manholes',
            'Reports of open, missing or damaged manhole covers',
            'Drainage Department'
          ),
          (
            'Flooding',
            'Reports of flooding in public areas',
            'Drainage Department'
          ),
          (
            'Damaged public facilities',
            'Reports of damaged public infrastructure and facilities',
            'Municipal Works Department'
          ),
          (
            'Other Public Infrastructure Issue',
            'Other public infrastructure problems not covered by the listed categories',
            'Municipal Works Department'
          )
      ) AS category_seed(name, description, department_name)
      INNER JOIN departments AS department
        ON department.name = category_seed.department_name
      ON CONFLICT (name) DO NOTHING;
    `);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('categories', {
      name: [
        'Potholes and damaged roads',
        'Broken streetlights',
        'Water leaks and burst pipes',
        'Illegal dumping',
        'Damaged footbridges and pedestrian bridges',
        'Damaged drainage systems',
        'Open or damaged manholes',
        'Flooding',
        'Damaged public facilities',
        'Other Public Infrastructure Issue',
      ],
    });
  },
};
