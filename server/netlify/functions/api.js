const serverless = require('serverless-http');
const app = require('../../app');
const connectDB = require('../../config/db');

const expressHandler = serverless(app);

exports.handler = async (event, context) => {
    try {
        await connectDB();
        return await expressHandler(event, context);
    } catch (error) {
        console.error('Netlify Function Error:', error);

        return {
            statusCode: 500,
            body: JSON.stringify({
                success: false,
                message: 'Backend server error'
            })
        };
    }
};