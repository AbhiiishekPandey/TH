const db = require('../db');

exports.getQueue = (req, res) => {
    db.query("SELECT * FROM cutting_queue WHERE status = 'queue' ORDER BY created_at DESC", (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(results);
    });
};

exports.addToQueue = (req, res) => {
    // Map frontend fields (title, sizes) to DB fields
    // DB: design, cloth_type, color, quantity, sizes
    // Frontend Item: title (maps to design), sizes, color, cloth_type
    const { title, sizes, color, cloth_type, dressName } = req.body;

    // Calculate total quantity from sizes array
    const quantity = Array.isArray(sizes)
        ? sizes.reduce((acc, curr) => acc + (Number(curr.quantity) || 0), 0)
        : 0;

    // Use dressName or title for the 'design' column
    const design = dressName || title || 'Untitled';

    const sql = `INSERT INTO cutting_queue (cloth_type, color, design, quantity, sizes, status) VALUES (?, ?, ?, ?, ?, 'queue')`;
    const values = [
        cloth_type || null,
        color || null,
        design,
        quantity,
        JSON.stringify(sizes || [])
    ];

    db.query(sql, values, (err, result) => {
        if (err) {
            console.error('Error adding to queue:', err);
            return res.status(500).json({ error: err.message });
        }
        res.status(201).json({
            id: result.insertId,
            design,
            cloth_type,
            color,
            quantity,
            sizes,
            status: 'queue'
        });
    });
};

exports.moveToProcess = (req, res) => {
    const { id } = req.params;
    db.query(
        "UPDATE cutting_queue SET status = 'process' WHERE id = ?",
        [id],
        (err, result) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            res.json({ message: 'Moved to process' });
        }
    );
};

exports.removeFromQueue = (req, res) => {
    const { id } = req.params;
    // Only delete if status is 'queue'
    db.query("DELETE FROM cutting_queue WHERE id = ? AND status = 'queue'", [id], (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        if (result.affectedRows === 0) {
            return res.status(400).json({ error: 'Item not found or already processed' });
        }
        res.json({ message: 'Deleted from queue' });
    });
};
