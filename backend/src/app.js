const express = require('express');
const cors = require('cors');
const { clientOrigin } = require('./config/env');
const { uploadDir } = require('./middleware/upload');

const app = express();
app.use(cors({ origin: clientOrigin }));
app.use(express.json());
app.use('/public', express.static(uploadDir));
app.use('/users', require('./routes/userRoutes'));
app.use('/tickets', require('./routes/ticketRoutes'));
app.use(require('./middleware/errorHandler'));

module.exports = app;
