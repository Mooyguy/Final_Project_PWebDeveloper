# The Stone Church Winnipeg – Full Stack App

This project imitates a simple church site with pages and a membership registration feature.

Tech stack:

- Node.js
- Express.js
- React.js (Vite)
- Axios

## Project Structure

```
stone-church-app/
├── backend/
│   ├── package.json
│   └── server.js
└── frontend/
    ├── package.json
    ├── index.html
    ├── vite.config.js
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── pages/
        │   ├── Home.jsx
        │   ├── Sermons.jsx
        │   ├── Giving.jsx
        │   └── Events.jsx
        └── components/
            └── Register.jsx
```

## How to Run

### 1) Backend

```bash
cd stone-church-app/backend
npm install
npm start
# Server on http://localhost:3000
```

### 2) Frontend

```bash
cd ../frontend
npm install
npm run dev
# App on http://localhost:5173
```

The frontend calls the backend at http://localhost:3000 for GET /members and POST /register.

## Notes

- Data is stored in-memory for demo purposes; it will reset on server restart.
- Replace with a real database (MongoDB/Postgres) for production.
