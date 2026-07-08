require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const modelRoutes = require('./routes/models');
const authRoutes = require('./routes/auth');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/models', modelRoutes);
app.use('/api/auth', authRoutes);

app.get('/', (req, res) => {
  res.send('3D Model Viewer API is running');
});

const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected');
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  });
