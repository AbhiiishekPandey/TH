const express = require('express');
const cors = require('cors');
require('dotenv').config();
const db = require('./db');


const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Debug Middleware
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
});

const clothStockRoutes = require('./routes/clothStock.routes');
const cuttingQueueRoutes = require('./routes/cuttingQueue.routes');
const processingRoutes = require('./routes/processing.routes');
const authRoutes = require('./routes/auth.routes');
const usersRoutes = require('./routes/users.routes');

console.log('Mounting routes...');
app.use('/api/cloth-stock', clothStockRoutes);
app.use('/api/cutting-queue', cuttingQueueRoutes);
app.use('/api/processing', processingRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/users', usersRoutes);
console.log('Routes mounted.');

const path = require('path');

// Serve static files from the React app
app.use(express.static(path.join(__dirname, '../build')));

// The "catchall" handler: for any request that doesn't
// match one above, send back React's index.html file.
// Regex /.*/ matches any path
app.get(/.*/, (req, res) => {
    const indexPath = path.join(__dirname, '../build/index.html');
    res.sendFile(indexPath, (err) => {
        if (err) {
            console.error('Error sending file:', err);
            res.status(500).send("Error loading frontend");
        }
    });
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
