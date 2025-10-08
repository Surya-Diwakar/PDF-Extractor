const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./lib/db');
const tableRoutes = require('./routes/tableRoutes');

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

// Mount the API routes
app.use('/api', tableRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));