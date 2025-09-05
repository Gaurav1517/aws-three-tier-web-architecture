# AWS Three-Tier Web Architecture

This project demonstrates a simple three-tier web application using Node.js (backend), React (frontend), and MySQL (database). We can run it locally or with Docker Compose.

---

## Table of Contents

- [Features](#features)
- [Prerequisites](#prerequisites)
- [Database Setup](#database-setup)
- [Local Installation](#local-installation)
- [Running Locally](#running-locally)
- [Docker Setup](#docker-setup)
- [Project Structure](#project-structure)
- [Useful Docker & Debug Commands](#useful-docker--debug-commands)
- [Troubleshooting](#troubleshooting)
- [Outputs](#output)

---

## Features

- **Backend:** Node.js + Express, connects to MySQL
- **Frontend:** React
- **Database:** MySQL
- **Containerization:** Docker & Docker Compose

---

## Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended)
- [npm](https://www.npmjs.com/)
- [MySQL](https://dev.mysql.com/downloads/mysql/)
- [Docker](https://www.docker.com/) & [Docker Compose](https://docs.docker.com/compose/)

---

## Database Setup

1. **Start MySQL server.**
2. **Create database and table:**

   ```sql
   CREATE DATABASE webappdb;
   USE webappdb;
   CREATE TABLE transactions (
     id INT AUTO_INCREMENT PRIMARY KEY,
     amount VARCHAR(255),
     description VARCHAR(255)
   );
   ```

3. **Create MySQL user (if needed):**

   ```sql
   CREATE USER 'gaurav'@'localhost' IDENTIFIED BY 'gaurav';
   GRANT ALL PRIVILEGES ON webappdb.* TO 'gaurav'@'localhost';
   FLUSH PRIVILEGES;
   ```

---

## Local Installation

### 1. **Clone the repository**

```sh
git clone <your-repo-url>
cd application-code
```

### 2. **Configure Backend**

Create a `.env` file in `app-tier`:

```
DB_HOST=localhost
DB_USER=gaurav
DB_PASSWORD=gaurav
DB_NAME=webappdb
```

### 3. **Install Dependencies**

```sh
cd app-tier
npm install

cd ../web-tier
npm install
```

---

## Running Locally

### 1. **Start Backend**

```sh
cd app-tier
node index.js
```
Backend runs on [http://localhost:4000](http://localhost:4000)

### 2. **Start Frontend**

```sh
cd web-tier
npm start
```
Frontend runs on [http://localhost:3000](http://localhost:3000)

### 3. **Proxy Setup**

Ensure `web-tier/package.json` contains:

```json
"proxy": "http://localhost:4000"
```

---

## Docker Setup

### 1. **Create `.env` file**

Place in the root (`application-code`):

```
MYSQL_ROOT_PASSWORD=root
MYSQL_DATABASE=webappdb
MYSQL_USER=gaurav
MYSQL_PASSWORD=gaurav

DB_HOST=db
DB_USER=gaurav
DB_PASSWORD=gaurav
DB_NAME=webappdb
```

### 2. **Build and Run Containers**

```sh
docker-compose up --build
```

- **Frontend:** [http://localhost:3000](http://localhost:3000)
- **Backend:** [http://localhost:4000](http://localhost:4000)
- **Database:** MySQL on port 3306

---

## Project Structure

```
application-code/
├── app-tier/         # Node.js backend
│   ├── index.js
│   ├── TransactionService.js
│   ├── DbConfig.js
│   ├── package.json
│   └── Dockerfile
├── web-tier/         # React frontend
│   ├── src/
│   ├── package.json
│   └── Dockerfile
├── docker-compose.yml
├── .env
├── .env.docker
└── init.sql
```

---

## Useful Docker & Debug Commands

- **Check running containers:**
  ```sh
  docker-compose ps
  ```

- **View logs for all or a specific service:**
  ```sh
  docker-compose logs
  docker-compose logs app-tier
  docker-compose logs web-tier
  docker-compose logs db
  ```

- **Open your app in the browser:**
  - Frontend: [http://localhost:3000](http://localhost:3000)
  - Backend: [http://localhost:4000/health](http://localhost:4000/health)
  - Backend API: [http://localhost:4000/transaction](http://localhost:4000/transaction)

- **Enter a running container:**
  ```sh
  docker-compose exec web-tier sh
  docker-compose exec app-tier sh
  docker-compose exec db bash
  ```

- **Test backend from inside a container:**
  ```sh
  curl http://app-tier:4000/health
  curl http://app-tier:4000/transaction
  ```
  Or, from your host:
  ```sh
  curl http://localhost:4000/health
  curl http://localhost:4000/transaction
  ```

- **Restart and rebuild everything:**
  ```sh
  docker-compose down -v
  docker-compose up --build
  ```

- **Check database directly (from db container):**
  ```sh
  docker-compose exec db bash
  mysql -u gaurav -pwebappdb
  # Enter password: gaurav
  USE webappdb;
  SELECT * FROM transactions;
  ```

---

## Troubleshooting

- **Database errors:** Check `.env` and MySQL user privileges.
- **Frontend 404s:** Ensure proxy is set and API URLs use `/transaction` or the correct host.
- **Container issues:** Run `docker-compose down -v` to reset volumes.
- **CORS issues:** Make sure backend uses `app.use(cors())` and listens on `0.0.0.0`.

---

## Output

- **docker compose**
![docker-compose](/snap/docker-compose.png)

- **app-snap**
![app-snap-1](/snap/app-1.png)
![app-snap-2](/snap/app-2.png)

- **docker compose containers**
![compose-container](/snap/compose-container.png)

- **mysql Database**
![mysql](/snap/mysql.png)

- **containers logs**
![logs-app-web-tier](/snap/logs-app-web-tier.png)
![logs-db-tier](/snap/logs-db-tier.png)

---

## License

MIT

---

## Author
Gaurav Chauhan