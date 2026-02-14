const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const contactController = require('./controllers/contactController');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.post('/api/contact', contactController.submitContactForm);

// Basic Route
app.get('/', (req, res) => {
    res.send('Avika AutoIndustries API is running');
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
