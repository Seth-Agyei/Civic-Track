// Import bcrypt for password hashing
import bcrypt from 'bcrypt';

/**
 * Hash a user's password before storing it in the database.
 *
 * @param {string} userPassword - The user's plain-text password.
 * @returns {Promise<string>} The hashed password.
 */
export const hashPassword = async (userPassword) => {
  return new Promise((resolve, reject) => {
    try {
      // Define the number of salt rounds to use
      const saltRounds = 11;

      // Generate a salt with the defined number of rounds
      bcrypt.genSalt(saltRounds)

        // Hash the password with the generated salt
        .then((salt) => bcrypt.hash(userPassword, salt))

        // Resolve the promise with the hashed password
        .then((hashedPass) => resolve(hashedPass))

        // Catch and reject any error during hashing
        .catch((err) => reject(new Error(`Error in the encryption: ${err.message}`)));

    } catch (err) {

      // Catch and reject any error during salt generation
      reject(new Error(`Error when generating the salt: ${err.message}`));
    }
  });
};