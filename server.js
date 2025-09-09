// server.js
require('dotenv').config();
const express = require('express');
const path = require('path');
const morgan = require('morgan');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();
connectDB();

app.use(cors());
app.use(morgan('dev'));
app.use(express.json()); // parse application/json

// serve uploaded files statically
// app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// routes
app.use('/api/employees', require('./routes/employees'));

// basic root
app.get('/', (req, res) => res.send('Employee management API running'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
