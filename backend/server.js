const express = require('express');
const { MongoClient } = require('mongodb');
const cors = require('cors');
require('dotenv').config();

const newsRoutes = require('./routes/news');
const authRoutes = require('./routes/auth');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Log requests
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
  next();
});

// Routes
app.use('/api/news', newsRoutes);
app.use('/api/auth', authRoutes);

// Database Connection
const client = new MongoClient(process.env.MONGODB_URI, {
  serverSelectionTimeoutMS: 30000, // Timeout after 5s instead of 30s/10s
});

// Health Check
app.get('/api/health', async (req, res) => {
  try {
    if (app.locals.db) {
      await client.db('admin').command({ ping: 1 });
      return res.json({
        status: 'online',
        db: 'connected',
        time: new Date().toISOString()
      });
    }
  } catch (error) {
    // Drop down to returning disconnected
  }

  res.json({
    status: 'online',
    db: 'disconnected',
    time: new Date().toISOString()
  });
});

client.connect()
  .then(() => {
    console.log('Connected to MongoDB');
    // Save db to app locals for routes to access
    app.locals.db = client.db(); 
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to connect to MongoDB:', err.message);
    // Continue running for news proxy functionality
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT} (without MongoDB)`);
    });
  });
