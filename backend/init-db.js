const db = require('./db');
const fs = require('fs');
const path = require('path');

const schemaPath = path.join(__dirname, 'schema.sql');
const schema = fs.readFileSync(schemaPath, 'utf8');

const queries = schema.split(';').filter(query => query.trim() !== '');

async function initDB() {
    console.log('Initializing database tables...');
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
    console.log('Database tables initialized successfully.');
    process.exit();
}

initDB().catch(err => {
    console.error('Failed to initialize DB:', err);
    process.exit(1);
});
