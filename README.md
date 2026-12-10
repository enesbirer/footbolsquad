# FootballSQUAD — Football Performance Analyzer

FootballSQUAD is a web application for exploring football player and team information through a single workspace. The interface includes player views, team and squad pages, fixtures, comparisons, transfer suggestions and activity logs.

The repository combines a browser-based frontend with an Express API and MySQL data access.

## Main areas

- **Players:** browse and manage player information
- **Teams and squad:** view team details and squad composition
- **Fixtures and matches:** work with fixture and match data
- **Comparison:** compare players or performance information
- **Transfer suggestions:** view transfer-related recommendations
- **Logs and users:** supporting administration and activity workflows
- **Dashboard UI:** navigation designed for desktop and mobile screens

Feature availability depends on the local database and the data loaded into it.

## Tech stack

| Layer | Technologies |
| --- | --- |
| Frontend | HTML, CSS, JavaScript |
| Charts and icons | Chart.js, Font Awesome |
| Backend | Node.js, Express |
| Database | MySQL |
| Database access | mysql2, Knex |

## Project structure

```text
footbolsquad/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   └── server.js
├── project/
│   ├── assets/
│   ├── css/
│   ├── js/
│   ├── pages/
│   └── index.html
├── generate_players.py
└── README.md
```

## Run locally

### Prerequisites

- Node.js
- MySQL Server

### 1. Create the database

Create a MySQL database named `football_db` (or use another name in your environment settings).

### 2. Configure the backend

Create `backend/.env` and set the connection details:

```env
PORT=5000
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=football_db
```

Use your own local database credentials. Do not commit the populated `.env` file.

### 3. Install and start the API

```bash
cd backend
npm install
npm start
```

The Express server serves the frontend from the `project/` directory as well as the API. Open:

```text
http://localhost:5000
```

The health endpoint is available at `/api/health`.

## Notes

This repository represents a development project. A working MySQL database and the expected tables/data are required for the data-backed pages and API routes.
