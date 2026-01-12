const db = require('../db');

exports.getProcessing = (req, res) => {
    // Fetch only active processing items
    db.query("SELECT * FROM processing WHERE status = 'processing' ORDER BY created_at DESC", (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(results);
    });
};

// Placeholder for future create/move logic
exports.moveToFinished = (req, res) => {
    res.status(501).json({ message: 'Not implemented yet' });
};
