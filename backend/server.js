const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());

// Initialize SQLite database
const db = new sqlite3.Database('./database.sqlite'); // Persistent file-based DB

// Initialize table
db.serialize(() => {
    db.run("CREATE TABLE IF NOT EXISTS content (id INTEGER PRIMARY KEY, section TEXT, value TEXT)");

    // Default content
    const defaults = [
        { section: 'hero_title', value: 'Discover Your Dream Home at Megaplex Prime' },
        { section: 'hero_subtitle', value: 'Luxurious Living Redefined' },
        { section: 'project_overview', value: 'Megaplex Prime offers a unique blend of modern design and natural beauty, providing an unparalleled living experience just for you.' },
        { section: 'amenities_title', value: 'World Class Amenities' },
        { section: 'amenity_1_title', value: 'Gym' },
        { section: 'amenity_1_desc', value: 'State of the art fitness center' },
        { section: 'amenity_2_title', value: 'Pool' },
        { section: 'amenity_2_desc', value: 'Infinity pool with stunning views' },
        { section: 'amenity_3_title', value: 'Gardens' },
        { section: 'amenity_3_desc', value: 'Lush green landscapes' },
        { section: 'connectivity_title', value: 'Seamless Connectivity' },
        { section: 'connectivity_desc', value: 'Located at the heart of the city, perfectly connected to major highways and metro stations.' },
        { section: 'construction_updates_title', value: 'Construction Updates' },
        { section: 'construction_updates_desc', value: 'Phase 1 completed. Phase 2 in progress. Expected delivery by 2025.' },
        { section: 'about_us', value: 'We are committed to building the future of real estate with quality and integrity.' },
        { section: 'faq_title', value: 'Frequently Asked Questions' },
        { section: 'faq_1_q', value: 'When is the possession date?' },
        { section: 'faq_1_a', value: 'Possession is expected by December 2025.' },
        { section: 'contact_email', value: 'info@megaplexprime.com' }
    ];

    defaults.forEach(item => {
        db.run("INSERT OR IGNORE INTO content (section, value) VALUES (?, ?)", [item.section, item.value]);
    });
});

// API Routes
app.get('/api/content', (req, res) => {
    db.all("SELECT * FROM content", [], (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json({ data: rows });
    });
});

app.post('/api/content', (req, res) => {
    const { section, value } = req.body;
    if (!section || !value) {
        return res.status(400).json({ error: "Missing section or value" });
    }

    // Check if exists, update or insert
    db.get("SELECT id FROM content WHERE section = ?", [section], (err, row) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        if (row) {
            db.run("UPDATE content SET value = ? WHERE section = ?", [value, section], function (err) {
                if (err) {
                    return res.status(500).json({ error: err.message });
                }
                res.json({ message: "Updated successfully", changes: this.changes });
            });
        } else {
            db.run("INSERT INTO content (section, value) VALUES (?, ?)", [section, value], function (err) {
                if (err) {
                    return res.status(500).json({ error: err.message });
                }
                res.json({ message: "Inserted successfully", id: this.lastID });
            });
        }
    });

});

app.post('/api/login', (req, res) => {
    const { email, password } = req.body;
    if (email === 'admin@gmail.com' && password === '1234') {
        res.json({ success: true, token: 'dummy-token' });
    } else {
        res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
});

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
