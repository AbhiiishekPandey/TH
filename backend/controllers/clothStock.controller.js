const db = require('../db');

exports.getAllClothStock = (req, res) => {
    db.query('SELECT * FROM cloth_stock ORDER BY created_at DESC', (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(results);
    });
};

exports.addClothStock = (req, res) => {
    const { color, design, quantity } = req.body;
    db.query(
        'INSERT INTO cloth_stock (color, design, quantity) VALUES (?, ?, ?)',
        [color, design, quantity || 0],
        (err, result) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            res.json({ id: result.insertId, color, design, quantity });
        }
    );
};

exports.updateClothStock = (req, res) => {
    const { id } = req.params;
    const { color, design, quantity } = req.body;
    db.query(
        'UPDATE cloth_stock SET color = ?, design = ?, quantity = ? WHERE id = ?',
        [color, design, quantity, id],
        (err, result) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            res.json({ message: 'Updated successfully' });
        }
    );
};

exports.deleteClothStock = (req, res) => {
    const { id } = req.params;
    db.query('DELETE FROM cloth_stock WHERE id = ?', [id], (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json({ message: 'Deleted successfully' });
    });
};
