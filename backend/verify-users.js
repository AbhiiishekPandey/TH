const db = require('./db');

const query = 'SELECT * FROM users';

db.query(query, (err, results) => {
    if (err) {
        console.error('Error fetching users:', err);
    } else {
        console.log('Current users in DB:', results.length);
        console.log(JSON.stringify(results, null, 2));
    }
    db.end();
});
