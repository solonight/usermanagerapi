CREATE DATABASE IF NOT EXISTS user_manager;
USE user_manager;

CREATE TABLE Users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    isAdmin BOOLEAN DEFAULT FALSE,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert an initial admin user (password: admin123)
INSERT INTO Users (email, password, isAdmin) 
VALUES ('admin@example.com', '$2a$10$rOzZTOb6s7Y1wLxZ7Yq.2uY1JkZ1cJZ1cJZ1cJZ1cJZ1cJZ1cJZ1cJ', TRUE);