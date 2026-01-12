const db = require('./db');
const bcrypt = require('bcryptjs');

async function createAdmin() {
    const name = 'Admin';
    const email = 'admin@th.com';
    const password = '12345678'; // Default password for seeding

    console.log(`Creating user: ${email} / ${password}`);

    try {
        const hashedPassword = await bcrypt.hash(password, 10);

        const query = 'INSERT INTO users (name, email, password) VALUES (?, ?, ?)';

        db.query(query, [name, email, hashedPassword], (err, result) => {
            if (err) {
                if (err.code === 'ER_DUP_ENTRY') {
                    console.log('User already exists!');
                } else {
                    console.error('Error creating user:', err.message);
                }
            } else {
                console.log('Admin user created successfully.');
            }
            process.exit();
        });
    } catch (err) {
        console.error('Script error:', err);
        process.exit(1);
    }
}

createAdmin();
