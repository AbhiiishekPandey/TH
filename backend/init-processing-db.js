const db = require('./db');
const fs = require('fs');
const path = require('path');

const schemaPath = path.join(__dirname, 'schema_processing.sql');
const schema = fs.readFileSync(schemaPath, 'utf8');

// Split queries by semicolon to handle multiple statements
const queries = schema.split(';').filter(query => query.trim() !== '');

async function initDB() {
    console.log('Initializing processing table...');
    for (const query of queries) {
        if (query.trim()) {
            await new Promise((resolve, reject) => {
                db.query(query, (err) => {
                    if (err) reject(err);
                    else resolve();
                });
            });
        }
    }
    console.log('Processing table initialized successfully.');
    process.exit(0);
}

initDB().catch(err => {
    console.error('Failed to initialize Processing DB:', err);
    process.exit(1);
});
