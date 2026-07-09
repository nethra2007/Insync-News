const express = require('express');
const jwt = require('jsonwebtoken');
const { ObjectId } = require('mongodb');
const bcrypt = require('bcryptjs');
const router = express.Router();

// DB Connection Guard Middleware
const checkDbConnection = (req, res, next) => {
  if (!req.app.locals.db) {
    return res.status(503).json({ 
      error: 'Database is unreachable. Please ensure your IP is whitelisted in MongoDB Atlas or check your connection string.' 
    });
  }
  next();
};

// Register
router.post('/signup', checkDbConnection, async (req, res) => {
  try {
    const { email, password } = req.body;
    const db = req.app.locals.db;
    const usersCollection = db.collection('users');
    
    // Check if user exists
    const existingUser = await usersCollection.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: 'User already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = {
      email,
      password: hashedPassword,
      preferences: ['technology'], // default preference
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const result = await usersCollection.insertOne(newUser);
    
    const token = jwt.sign({ id: result.insertedId }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.status(201).json({ 
      token, 
      user: { id: result.insertedId, email: newUser.email, preferences: newUser.preferences } 
    });
  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Login
router.post('/login', checkDbConnection, async (req, res) => {
  try {
    const { email, password } = req.body;
    const db = req.app.locals.db;
    const usersCollection = db.collection('users');

    const user = await usersCollection.findOne({ email });
    
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, user: { id: user._id, email: user.email, preferences: user.preferences } });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get Me (Protected)
router.get('/me', checkDbConnection, async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ error: 'No token provided' });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const db = req.app.locals.db;
    const usersCollection = db.collection('users');

    const user = await usersCollection.findOne({ _id: new ObjectId(decoded.id) }, { projection: { password: 0 } });
    if (!user) return res.status(404).json({ error: 'User not found' });

    res.json(user);
  } catch (error) {
    res.status(401).json({ error: 'Unauthorized' });
  }
});

// Update Preferences
router.put('/preferences', checkDbConnection, async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ error: 'No token provided' });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const { preferences } = req.body;
    
    const db = req.app.locals.db;
    const usersCollection = db.collection('users');

    const result = await usersCollection.findOneAndUpdate(
      { _id: new ObjectId(decoded.id) },
      { $set: { preferences, updatedAt: new Date() } },
      { returnDocument: 'after', projection: { password: 0 } }
    );

    if (!result) return res.status(404).json({ error: 'User not found' });
    res.json(result); // Using `result` directly in mongodb 6+ (previously v4 is `result.value`)
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
