const db = require('../db');

exports.getStaffCount = (req, res) => {
    const query = 'SELECT COUNT(*) as count FROM users';

    db.query(query, (err, results) => {
        if (err) {
            console.error('Error fetching staff count:', err);
            return res.status(500).json({ message: 'Error fetching staff count' });
        }

        res.json({ count: results[0].count });
    });
};
