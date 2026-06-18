const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const path = require('path');

const app = express();

// Middleware configuration
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static frontend files (index.html, script.js, style.css) from your public folder
app.use(express.static(path.join(__dirname, 'public')));

// 1. Establish phpMyAdmin MySQL Database Connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',           // Default phpMyAdmin username
    password: '',           // Default phpMyAdmin password (empty)
    database: 'baringo_data'
});

db.connect((err) => {
    if (err) {
        console.error('❌ Error logging into phpMyAdmin MySQL database:', err.message);
        return;
    }
    console.log('✅ Connected to phpMyAdmin MySQL database successfully!');
});

// 2. WEB API ENDPOINT: Fetch all data points to plot on your frontend Leaflet map
app.get('/api/reports', (req, res) => {
    const query = `
        SELECT r.id, r.phone_number, r.sub_county, r.issue_type, r.description, r.status, r.created_at,
               l.latitude, l.longitude, l.image_url
        FROM reports r
        LEFT JOIN locations l ON r.id = l.report_id
        ORDER BY r.created_at DESC
    `;
    
    db.query(query, (err, results) => {
        if (err) {
            console.error('Error fetching map markers:', err.message);
            return res.status(500).json({ error: 'Database retrieval failure' });
        }
        res.json(results);
    });
});

// 3. AFRICA'S TALKING USSD ENDPOINT: Process incoming USSD sessions and save them directly to MySQL
app.post('/ussd', (req, res) => {
    const { sessionId, serviceCode, phoneNumber, text } = req.body;
    
    let response = '';
    let textArray = text ? text.split('*') : [];
    let step = textArray.length;

    // Baseline fallback coordinates for Baringo County sub-counties
    const subCountyCoordinates = {
        '1': { name: 'Baringo Central', lat: 0.4803, lng: 35.7412 },
        '2': { name: 'Marigat', lat: 0.4636, lng: 35.9814 },
        '3': { name: 'Tiati', lat: 1.1215, lng: 36.0124 },
        '4': { name: 'Mogotio', lat: 0.0333, lng: 35.9833 }
    };

    const issueTypes = {
        '1': 'Water Resource Issue',
        '2': 'Road/Infrastructure Damage',
        '3': 'Security Threat',
        '4': 'Health Facility Emergency'
    };

    if (text === '') {
        // Main USSD Welcome Screen
        response = `CON Welcome to Ngo'Data Baringo Platform.
Select your Sub-County:
1. Baringo Central
2. Marigat
3. Tiati
4. Mogotio`;
    } else if (step === 1) {
        // Sub-County Selected -> Prompt for issue category
        response = `CON Select the emergency category:
1. Water Issue
2. Road Damage
3. Security Threat
4. Health Emergency`;
    } else if (step === 2) {
        // Issue Selected -> Prompt for details
        response = `CON Briefly describe the incident/request:`;
    } else if (step === 3) {
        // Text details entered -> Process inputs and write into MySQL
        const selectedSubCountyKey = textArray[0];
        const selectedIssueKey = textArray[1];
        const descriptionText = textArray[2];

        const subCountyData = subCountyCoordinates[selectedSubCountyKey] || { name: 'Unknown', lat: 0.4803, lng: 35.7412 };
        const issueName = issueTypes[selectedIssueKey] || 'General Community Report';

        // Insert into the 'reports' table first
        const reportQuery = `INSERT INTO reports (phone_number, sub_county, issue_type, description) VALUES (?, ?, ?, ?)`;
        
        db.query(reportQuery, [phoneNumber, subCountyData.name, issueName, descriptionText], (err, result) => {
            if (err) {
                console.error('USSD Report Entry Failed:', err.message);
            } else {
                const newReportId = result.insertId;
                
                // Insert matching geo-coordinates into 'locations' table for map integration
                const locationQuery = `INSERT INTO locations (report_id, latitude, longitude) VALUES (?, ?, ?)`;
                db.query(locationQuery, [newReportId, subCountyData.lat, subCountyData.lng], (locationErr) => {
                    if (locationErr) console.error('USSD Mapping Entry Failed:', locationErr.message);
                });
            }
        });

        response = `END Thank you. Your critical report for ${subCountyData.name} has been securely broadcast to the dashboard map.`;
    }

    res.set('Content-Type', 'text/plain');
    res.send(response);
});

// 4. Bind server execution to port 8080 to cleanly match your Localtonet tunnel config
const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
    console.log(`🚀 Node.js Backend Server active and broadcasting at http://localhost:${PORT}`);
});