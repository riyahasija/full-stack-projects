# SubNotify - Subscription Manager

A complete, production-ready full-stack web application designed to help users track subscriptions, monitor spending, receive alerts for renewals and price drops, analyze subscription expenses, and export reports.

## Project Architecture

- **Frontend**: React.js (via `create-react-app`)
  - **Routing**: `react-router-dom`
  - **State Management**: `zustand`
  - **Data Visualization**: `chart.js` and `react-chartjs-2`
  - **Styling**: Pure CSS with Dark SaaS UI constraints
- **Backend**: FastAPI (Python)
  - **ORM**: SQLAlchemy
  - **Database**: MySQL (PyMySQL)
  - **Authentication**: JWT & Simulated Google OAuth
  - **PDF Generation**: `fpdf`

## Requirements

- Node.js (v16+)
- Python 3.9+
- MySQL Server

## Getting Started

### 1. Database Setup

Ensure MySQL Server is running locally. The application defaults to the following credentials:
- **Host**: localhost
- **Port**: 3306
- **User**: root
- **Password**: password
- **Database**: subnotify

Execute the following in MySQL before starting the backend:
```sql
CREATE DATABASE IF NOT EXISTS subnotify;
```

*(You can change the credentials in `backend/app/database.py` or provide a `.env` file.)*

### 2. Backend Setup

Open a terminal and navigate to the `backend` directory:
```bash
cd backend
python -m venv venv

# Windows
venv\Scripts\activate
# Mac/Linux
# source venv/bin/activate

pip install -r requirements.txt # (Or manually via pip install fastapi uvicorn sqlalchemy pymysql cryptography python-jose[cryptography] passlib[bcrypt] python-multipart pydantic-settings reportlab fpdf httpx setuptools)
```

Run the server:
```bash
uvicorn app.main:app --reload
```
The FastAPI instance will automatically create the database schemas on startup.

### 3. Frontend Setup

Open a new terminal and navigate to the `subnotify-frontend` directory:
```bash
cd subnotify-frontend
npm install
npm start
```

The application will launch on `http://localhost:3000`.

## Features
- **Modern Dark UI**: Aesthetic glassmorphism, glowing gradients, high-contrast dark mode.
- **Budget Tracking**: Visual progress bars mapping spend against defined limits.
- **Visual Analytics**: Interactive bar and pie charts for expense breakdown.
- **Alerts Simulation**: Renewals, budget warnings, and dynamic simulated price drop alerts.
- **PDF Export**: Generate monthly and annual summaries via the dashboard.
