require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./src/config/db');
const quizRoutes = require('./src/routes/quizRoutes');

const app = express();

// Establish Quiz Database Sandbox connection
connectDB();

app.use(cors());
app.use(express.json());

// Mount Quiz API endpoints
app.use('/api/quiz', quizRoutes);

// Wildcard 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route path not found.' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\x1b[32m%s\x1b[0m`, `[Quiz Server] Running cleanly on port ${PORT}`);
});