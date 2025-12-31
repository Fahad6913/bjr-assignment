const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

// 1. IMPORT YOUR ROUTES
const authRoutes = require('./routes/auth');
const taskRoutes = require('./routes/tasks'); // Uncomment this after you create tasks.js

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// 2. MOUNT YOUR ROUTES
// This links your logic to the URL path: http://localhost:5000/api/auth
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);

// Helper route to check if server is alive
app.get('/', (req, res) => res.send("API is running..."));

// Database Connection
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log("DB Connection Error:", err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
