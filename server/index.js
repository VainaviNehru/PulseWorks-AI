
require('dotenv').config();

const app = require('./app');
const connectDB = require('./config/db');

const startServer = async () => {
    try {
        if (!process.env.JWT_SECRET) {
            throw new Error('JWT_SECRET is missing from .env');
        }

        await connectDB();

        const PORT = process.env.PORT || 5000;

        app.listen(PORT, () => {
            console.log('-----------------------------------');
            console.log('PulseWorks AI Backend Started');
            console.log(`Server running on port ${PORT}`);
            console.log('MongoDB Atlas connected');
            console.log('-----------------------------------');
        });
    } catch (error) {
        console.error('Unable to start server:', error.message);
        process.exit(1);
    }
};

startServer();
