const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { jwtSecret } = require('../config/env');

exports.register = async (req, res) => {
  const { first_name, last_name, email, password } = req.body;
  if (typeof email !== 'string' || typeof password !== 'string' || !email || password.length < 8) {
    return res.status(400).json({ error: 'Email and a password of 8+ characters are required' });
  }
  if (await User.findOne({ email })) {
    return res.status(409).json({ error: 'User already exists' });
  }
  await User.create({ first_name, last_name, email, password: await bcrypt.hash(password, 10) });
  res.status(201).json({ status: 'Registered' });
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  const valid = typeof email === 'string' && typeof password === 'string';
  const user = valid && (await User.findOne({ email }));
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ error: 'Invalid email or password' });
  }
  const { _id, first_name, last_name, role } = user;
  const token = jwt.sign({ _id, first_name, last_name, email, role }, jwtSecret, { expiresIn: '1h' });
  res.send(token);
};

exports.profile = async (req, res) => {
  const user = await User.findById(req.user._id).select('-password');
  if (!user) return res.status(404).json({ error: 'User does not exist' });
  res.json(user);
};
