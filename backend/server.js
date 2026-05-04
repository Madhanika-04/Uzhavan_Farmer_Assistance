const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// Load environment variables
dotenv.config();

// Connect to database
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/farmers', require('./routes/farmerRoutes'));
app.use('/api/alerts', require('./routes/alertRoutes'));
app.use('/api/advisory', require('./routes/advisoryRoutes'));
app.use('/api/weather', require('./routes/weatherRoutes'));

app.get('/', (req, res) => {
  res.send('Uzhavan Alert API is running...');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
