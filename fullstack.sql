CREATE DATABASE IF NOT EXISTS fullstack;
USE fullstack;

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    phone VARCHAR(20) NOT NULL,
    password VARCHAR(255) NOT NULL
);

-- Password (plain): Admin=123456, Budi=password, Siti=rahasia, Andi=admin123
INSERT INTO users (name, email, phone, password) VALUES
('Admin',           'admin@mail.com', '081234567890', '$2a$08$cLNUnHsgiNfdeskIwQTrTOSBodrRIPxU8XX4CY4X1h4Zn50GyuR/.'),  -- 123456
('Budi Santoso',    'budi@gmail.com', '081298765432', '$2a$08$RtUmqJnjSQ8Dr8YQRK05wuRaR50F7kw9oSrKQq2e14ZJKuZ2Rql6C'),  -- password
('Siti Rahayu',     'siti@yahoo.com', '085611223344', '$2a$08$ZPZUUSUrcqZRA1aJmqtBBuQq.9ofCA2khWOc6lMtmgqVg.Gf4Opxm'), -- rahasia
('Andi Pratama',    'andi@gmail.com', '087855667788', '$2a$08$d6GQJIyZsZdXiX6vWDDd.OyYwbVKx7DVOxeov7nqOqkjZK5dYkq3m');  -- admin123