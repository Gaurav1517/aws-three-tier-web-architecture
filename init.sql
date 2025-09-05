CREATE DATABASE IF NOT EXISTS webappdb;
USE webappdb;

CREATE TABLE IF NOT EXISTS transactions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  amount VARCHAR(255),
  description VARCHAR(255)
);

-- Ensure the user 'gaurav' exists and uses the correct authentication plugin
CREATE USER IF NOT EXISTS 'gaurav'@'%' IDENTIFIED BY 'gaurav';
ALTER USER 'gaurav'@'%' IDENTIFIED WITH mysql_native_password BY 'gaurav';
GRANT ALL PRIVILEGES ON webappdb.* TO 'gaurav'@'%';
FLUSH PRIVILEGES;