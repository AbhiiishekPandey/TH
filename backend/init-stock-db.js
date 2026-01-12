const db = require('./db');
const fs = require('fs');
const path = require('path');

const schemaPath = path.join(__dirname, 'schema.sql');
const schema = fs.readFileSync(schemaPath, 'utf8');

console.log('Initializing cloth_stock table...');

db.query(schema, (err, results) => {
    if (err) {
        console.error('Error initializing cloth_stock table:', err);
        process.exit(1);
    }
    console.log('Cloth Stock table initialized successfully.');
    process.exit(0);
});
