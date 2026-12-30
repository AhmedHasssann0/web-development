const mongoose = require('mongoose');
const app = require('./app');

const PORT = process.env.PORT || 5000;
const { MONGO_URI } = process.env;

// 0.0.0.0 makes the app reachable from outside the container
app.listen(PORT, '0.0.0.0', () => console.log(`Server listening on port ${PORT}`));

if (MONGO_URI) {
    mongoose.connect(MONGO_URI)
        .then(() => console.log('Connected to MongoDB'))
        .catch((error) => {
            console.error('Could not connect to MongoDB:', error.message);
            process.exit(1);
        });
} else {
    console.warn('MONGO_URI is not set: running without a database');
}
