# Design OS Backend

## Quick Start

### 1. Install Dependencies
```bash
cd backend
pip install -r requirements.txt
```

### 2. Setup PostgreSQL Database
Make sure PostgreSQL is running and create the database:
```sql
CREATE DATABASE designos;
```

### 3. Configure Environment
Edit `.env` file with your database credentials:
```
DATABASE_URL=postgresql://postgres:your_password@localhost:5432/designos
```

### 4. Run the Server
```bash
uvicorn app.main:app --reload --port 8000
```

API will be available at: http://localhost:8000
API Docs: http://localhost:8000/docs

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/auth/register` | POST | Register new user |
| `/api/auth/login` | POST | Login (returns JWT) |
| `/api/auth/me` | GET | Get current user |
| `/api/stocks` | GET | Get stock quotes |
| `/api/stocks/market/overview` | GET | Market overview |
| `/api/portfolios` | GET/POST | User portfolios |
| `/api/watchlists` | GET/POST | User watchlists |
| `/api/ai/chat` | POST | AI financial analyst |
