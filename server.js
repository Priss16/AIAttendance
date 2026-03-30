const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const { MongoMemoryServer } = require('mongodb-memory-server');
const seedDatabase = require('./seed');

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', require('./routes/auth'));
app.use('/api/courses', require('./routes/courses'));
app.use('/api/attendance', require('./routes/attendance'));

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  let MONGO_URI = process.env.MONGO_URI;

  try {
    if (!MONGO_URI || MONGO_URI.includes('127.0.0.1')) {
      const mongoServer = await MongoMemoryServer.create();
      MONGO_URI = mongoServer.getUri();
      console.log('-> No local MongoDB detected. Starting temporary In-Memory Database at:', MONGO_URI);
    }

    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB successfully');
    
    await seedDatabase();

    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  } catch (err) {
    console.error('Server startup error:', err);
  }
};

startServer();
