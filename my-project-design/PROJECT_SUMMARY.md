# Design OS - Full-Stack Financial Analytics Platform

## Quick Start

### Prerequisites
- Node.js 18+
- Python 3.10+
- PostgreSQL 15+

### 1. Database Setup
```sql
CREATE DATABASE designos;
```

### 2. Backend (FastAPI - Port 8000)
```bash
cd backend
pip install -r requirements.txt
# Edit .env with your PostgreSQL password
uvicorn app.main:app --reload --port 8000
```

### 3. Frontend (Vite React - Port 3001)
```bash
cd frontend
npm install
npm run dev
```

---

## Project Structure

```
my-project-design/
├── frontend/               # React + Vite + TypeScript
│   ├── src/
│   │   ├── components/     # UI components (MarketDashboard, PortfolioDashboard, etc.)
│   │   ├── pages/          # Page wrappers (LoginPage, MarketDashboardPage, etc.)
│   │   ├── context/        # AuthContext for authentication state
│   │   ├── services/       # api.ts - Axios API client
│   │   └── App.tsx         # React Router setup
│   └── vite.config.ts      # Vite config with Tailwind + path aliases
│
├── backend/                # FastAPI + SQLAlchemy + PostgreSQL
│   ├── app/
│   │   ├── core/           # config.py, database.py, security.py
│   │   ├── models/         # User, Portfolio, Holding, Watchlist
│   │   ├── routes/         # auth.py, stocks.py, portfolio.py, ai.py
│   │   ├── schemas/        # Pydantic models for API
│   │   ├── services/       # stock_service.py (yfinance), ai_service.py (OpenRouter)
│   │   └── main.py         # FastAPI app entry
│   ├── .env                # Environment variables
│   └── requirements.txt    # Python dependencies
│
└── product/                # Static JSON data (legacy Design OS data)
```

---

## Backend API Endpoints

| Endpoint | Method | Auth | Description |
|----------|--------|------|-------------|
| `/api/auth/register` | POST | ❌ | Register new user |
| `/api/auth/login` | POST | ❌ | Login (returns JWT) |
| `/api/auth/me` | GET | ✅ | Get current user |
| `/api/stocks` | GET | ❌ | Get stock quotes (yfinance) |
| `/api/stocks/quote/{symbol}` | GET | ❌ | Get single stock quote |
| `/api/stocks/market/overview` | GET | ❌ | Market overview with indices |
| `/api/portfolios` | GET/POST | ✅ | User portfolios CRUD |
| `/api/portfolios/{id}/holdings` | GET/POST | ✅ | Portfolio holdings |
| `/api/watchlists` | GET/POST/PUT/DELETE | ✅ | User watchlists CRUD |
| `/api/ai/chat` | POST | ❌ | AI financial analyst chat |

---

## Frontend Pages & Routes

| Route | Page Component | Description |
|-------|----------------|-------------|
| `/login` | LoginPage | Email/password login |
| `/register` | RegisterPage | User registration |
| `/ai-analyst` | AIAnalystPage | AI chat interface |
| `/market` | MarketDashboardPage | Real-time stock data |
| `/portfolio` | PortfolioDashboardPage | Portfolio management |
| `/reports` | ReportsCenterPage | Report generation |
| `/safety` | AIEvaluationSafetyPage | AI system monitoring |
| `/data` | DataIngestionPage | Data pipeline (placeholder) |

---

## Key Configuration Files

### backend/.env
```env
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/designos
SECRET_KEY=your-secret-key
OPENROUTER_API_KEY=sk-or-v1-...
FRONTEND_URL=http://localhost:3000
```

### frontend/vite.config.ts
- Port: 3000
- Path alias: `@/` → `src/`
- Plugins: React, TailwindCSS

---

## Database Models (PostgreSQL)

### users
| Column | Type | Description |
|--------|------|-------------|
| id | SERIAL | Primary key |
| email | VARCHAR | Unique email |
| hashed_password | VARCHAR | bcrypt hash |
| full_name | VARCHAR | Display name |
| is_active | BOOLEAN | Account status |

### portfolios
| Column | Type | Description |
|--------|------|-------------|
| id | SERIAL | Primary key |
| user_id | INTEGER | FK → users |
| name | VARCHAR | Portfolio name |
| currency | VARCHAR | Default: USD |

### holdings
| Column | Type | Description |
|--------|------|-------------|
| id | SERIAL | Primary key |
| portfolio_id | INTEGER | FK → portfolios |
| symbol | VARCHAR | Stock symbol |
| quantity | FLOAT | Number of shares |
| average_cost | FLOAT | Cost basis |

### watchlists
| Column | Type | Description |
|--------|------|-------------|
| id | SERIAL | Primary key |
| user_id | INTEGER | FK → users |
| name | VARCHAR | Watchlist name |
| symbols | JSON | Array of symbols |

---

## External Services

1. **Stock Data**: Yahoo Finance via `yfinance` library
2. **AI Chat**: OpenRouter API (Claude 3.5 Sonnet model)

---

## Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| bcrypt/passlib error | Use bcrypt directly (already fixed in security.py) |
| email-validator missing | `pip install email-validator` |
| CORS error | Backend allows localhost:3000 and 5173 |
| Database connection | Check .env DATABASE_URL password |
| Market page blank | Check marketOverview has topGainers/topLosers arrays |

---

## For AI Agents

When working on this project:
1. **Frontend changes**: Edit files in `frontend/src/`
2. **Backend API**: Edit files in `backend/app/routes/`
3. **Database models**: Edit `backend/app/models/`
4. **Always run both servers** for full functionality
5. **API docs available at**: http://localhost:8000/docs
