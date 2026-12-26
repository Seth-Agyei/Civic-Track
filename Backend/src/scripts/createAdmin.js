
import readline from 'node:readline/promises'
import { stdin as input, stdout as output } from 'node:process'

import { sequelize } from '../libraries/DBConnections.js'
import { Role } from '../db/models/Role.js'
import { User } from '../db/models/User.js'
import { hashPassword } from '../utils/auth/passwordHash.js'

const rl = readline.createInterface({ input, output })

try {
  console.log('\n====================================')
  console.log('   CIVICTRACK ADMINISTRATOR SETUP')
  console.log('====================================\n')

  const firstName = (await rl.question('First name: ')).trim()
  const lastName = (await rl.question('Last name: ')).trim()
  const email = (await rl.question('Email address: ')).trim().toLowerCase()
  const phoneNumber = (await rl.question('Phone number: ')).trim()
  const password = await rl.question('Password: ')

  if (!firstName || !lastName || !email || !phoneNumber || !password) {
    throw new Error('All fields are required.')
  }

  console.log('\nConnecting to the database...')

  await sequelize.authenticate()

  console.log('Database connection successful.')

  const existingUser = await User.findOne({
    where: { email },
  })

  if (existingUser) {
    throw new Error('An account with this email already exists.')
  }

  const adminRole = await Role.findOne({
    where: { name: 'Administrator' },
  })

  if (!adminRole) {
    throw new Error(
      'Administrator role was not found. Run the role seeder first.'
    )
  }

  console.log('Administrator role found.')
  console.log('Encrypting password...')

  const passwordHash = await hashPassword(password)

  const admin = await User.create({
    roleId: adminRole.id,
    firstName,
    lastName,
    email,
    phoneNumber,
    passwordHash,
    status: 'active',
  })

  console.log('\n====================================')
  console.log('ADMINISTRATOR CREATED SUCCESSFULLY')
  console.log('====================================')
  console.log(`Name: ${admin.firstName} ${admin.lastName}`)
  console.log(`Email: ${admin.email}`)
  console.log(`Role: ${adminRole.name}`)
  console.log(`Status: ${admin.status}`)
  console.log('\nYou can now log in through the CivicTrack login page.')

} catch (error) {
  console.error('\nAdministrator setup failed:')
  console.error(error.message)

  process.exitCode = 1

} finally {
  rl.close()
  await sequelize.close()
}
