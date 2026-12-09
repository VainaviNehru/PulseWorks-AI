
require('dotenv').config();

const express = require('express');
const appModule = require('./app');
const connectDB = require('./config/db');

// Handle both direct Express exports and named app exports.
const app = typeof appModule.listen === 'function'
    ? appModule
    : appModule.app;

const startServer = async () => {
    try {
        if (!app || typeof app.listen !== 'function') {
            throw new Error(
                'Invalid Express app export. Check module.exports in app.js.'
            );
        }

        if (!process.env.JWT_SECRET) {
            throw new Error('JWT_SECRET is missing from environment variables.');
        }

        // Connect to MongoDB before starting the server.
        await connectDB();

        const PORT = process.env.PORT || 5000;

        const server = app.listen(PORT, '0.0.0.0', () => {
            console.log('-----------------------------------');
            console.log('PulseWorks AI Backend Started');
            console.log(`Server running on port ${PORT}`);
            console.log('MongoDB Atlas connected');
            console.log('-----------------------------------');
        });

        server.on('error', (error) => {
            console.error('Server error:', error.message);
            process.exit(1);
        });

    } catch (error) {
        console.error('Unable to start server:', error.message);
        process.exit(1);
    }
};

startServer();
