import fs from 'fs/promises';
import path from 'path';
import url from 'url';

// Setup file path
const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const filePath = path.join(__dirname, 'usrdb.json');

// Define return codes (like C #define)
export const EXIST = -1;    // User already exists
export const ERROR = -2;    // General error (e.g., parsing or file I/O)
export const DONE = 0;      // Success

// Read all users from file
export async function readAllUserHandler() {
  try {
    const data = await fs.readFile(filePath, 'utf8');
    return data ? JSON.parse(data) : { users: [] };
  } catch (error) {
    console.error('Error reading file:', error);
    return { users: [] }; // Fallback
  }
}

// Check if user exists by ID
export function checkIfUserExists(userObj, userList) {
  return userList.some((existingUser) => existingUser.id === userObj.id);
}

// Write user to file if they don’t exist
export async function writeUserToFile(userJson = '') {
  try {
    // Parse the incoming user JSON string
    const newUser = JSON.parse(userJson.trim());

    // Validate it has an id
    if (!newUser.id) {
      throw new Error('User must have an id');
    }

    // Read current data
    const jsonData = await readAllUserHandler();

    // Check if user exists by id
    if (!checkIfUserExists(newUser, jsonData.users)) {
      jsonData.users.push(newUser);
      await fs.writeFile(filePath, JSON.stringify(jsonData, null, 2), 'utf8');
      console.log('User added successfully:', newUser);
      return DONE; // Success!
    } else {
      console.log('User already exists:', newUser.id);
      return EXIST; // Duplicate user
    }
  } catch (error) {
    console.error('Error in writeUserToFile:', error.message);
    return ERROR; // Something broke
  }
}

// // Test it
// (async () => {
//   console.log(await readAllUserHandler());
//   const result = await writeUserToFile('{ "id": 9, "name": "aaa" }');
//   console.log('Result:', result); // Should be 0 (DONE) or -1 (EXIST)
// })();