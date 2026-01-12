const db = require('./db');
const fs = require('fs');
const path = require('path');

const schemaPath = path.join(__dirname, 'schema_queue.sql');
const schema = fs.readFileSync(schemaPath, 'utf8');

const queries = schema.split(';').filter(query => query.trim() !== '');

async function initDB() {
    console.log('Initializing queue table...');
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
    console.log('Queue table initialized successfully.');
    process.exit();
}

initDB().catch(err => {
    console.error('Failed to initialize Queue DB:', err);
    process.exit(1);
});
