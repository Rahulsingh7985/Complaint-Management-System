const { Schema, model } = require('mongoose');

const userSchema = new Schema({
  first_name: { type: String, trim: true },
  last_name: { type: String, trim: true },
  email: { type: String, required: true, unique: true, trim: true },
  password: { type: String, required: true },
  role: { type: Number, default: 0 }, // 0 = user, 1 = admin
  date: { type: Date, default: Date.now },
});

module.exports = model('users', userSchema);
