CREATE DATABASE IF NOT EXISTS notesdb;

USE notesdb;

CREATE TABLE IF NOT EXISTS notes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    note VARCHAR(255) NOT NULL
);

INSERT INTO notes (note)
VALUES
('Learn Jenkins'),
('Learn Docker');
