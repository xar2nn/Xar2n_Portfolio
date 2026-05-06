const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 8080; // Render expects apps to bind to PORT
const frontendDistPath = path.join(__dirname, 'dist');

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(frontendDistPath));

// Basic Route
app.get('/api', (req, res) => {
    res.json({ message: 'Backend is running successfully!' });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});