DROP TABLE IF EXISTS processing;

CREATE TABLE processing (
    id INT AUTO_INCREMENT PRIMARY KEY,
    queue_id INT,
    cloth_type VARCHAR(100),
    color VARCHAR(50),
    design VARCHAR(100),
    quantity INT DEFAULT 0,
    sizes JSON,
    status ENUM('processing', 'completed') DEFAULT 'processing',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    received_at DATETIME DEFAULT NULL,
    FOREIGN KEY (queue_id) REFERENCES cutting_queue(id) ON DELETE SET NULL
);
