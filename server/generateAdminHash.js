// Run this once locally to generate ADMIN_PASSWORD_HASH for your .env file.
// Usage: node generateAdminHash.js yourPlainPassword
const bcrypt = require('bcryptjs');

const plainPassword = process.argv[2];

if (!plainPassword) {
  console.log('Usage: node generateAdminHash.js <yourPassword>');
  process.exit(1);
}

bcrypt.hash(plainPassword, 10).then((hash) => {
  console.log('Add this to your .env as ADMIN_PASSWORD_HASH:');
  console.log(hash);
});
