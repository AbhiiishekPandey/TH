DROP TABLE IF EXISTS cutting_queue;

CREATE TABLE cutting_queue (
    id INT AUTO_INCREMENT PRIMARY KEY,
    cloth_type VARCHAR(100),
    color VARCHAR(50),
    design VARCHAR(100), -- Maps to title/dressName
    quantity INT DEFAULT 0, -- Total quantity
    sizes JSON, -- Kept for frontend compatibility
    status ENUM('queue', 'process', 'completed') DEFAULT 'queue',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
