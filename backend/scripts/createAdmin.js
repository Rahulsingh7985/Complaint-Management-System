// Usage: npm run create-admin -- you@example.com
// Promotes an already registered user to admin.
const mongoose = require('mongoose');
const { mongoUri } = require('../src/config/env');
const User = require('../src/models/User');

(async () => {
  await mongoose.connect(mongoUri);
  const result = await User.updateOne({ email: process.argv[2] || null }, { role: 1 });
  console.log(result.matchedCount ? 'Done. Log in again.' : 'No user with that email.');
  await mongoose.disconnect();
})();
