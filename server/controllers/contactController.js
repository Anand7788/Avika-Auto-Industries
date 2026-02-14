const fs = require('fs');
const path = require('path');

const DB_FILE = path.join(__dirname, '../enquiries.json');

// Helper to read DB
const readDB = () => {
    if (!fs.existsSync(DB_FILE)) {
        return [];
    }
    const data = fs.readFileSync(DB_FILE);
    return JSON.parse(data);
};

// Helper to write to DB
const writeDB = (data) => {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
};

exports.submitContactForm = (req, res) => {
    try {
        const { name, email, phone, message } = req.body;

        if (!name || !email || !message) {
            return res.status(400).json({ error: 'Please fill in all required fields' });
        }

        const newEnquiry = {
            id: Date.now(),
            name,
            email,
            phone,
            message,
            date: new Date().toISOString()
        };

        const enquiries = readDB();
        enquiries.push(newEnquiry);
        writeDB(enquiries);

        // TODO: Send Email Notification logic here (e.g. using Nodemailer)
        console.log(`New Enquiry Received from ${name}: ${message}`);

        res.status(201).json({ message: 'Enquiry submitted successfully', data: newEnquiry });
    } catch (error) {
        console.error('Error submitting form:', error);
        res.status(500).json({ error: 'Server error' });
    }
};
