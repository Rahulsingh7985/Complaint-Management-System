const { port, mongoUri } = require('./config/env');
const connectDB = require('./config/db');
const app = require('./app');

connectDB(mongoUri)
  .then(() => app.listen(port, () => console.log(`Server running on port ${port}`)))
  .catch((err) => {
    console.error('MongoDB connection failed:', err.message);
    process.exit(1);
  });
