# Finassist Setup Guide

## Prerequisites

- Python 3.9+
- Node.js 18+
- PostgreSQL 12+
- Redis (for Celery)

## Backend Setup

1. **Navigate to backend directory:**
```bash
cd backend
```

2. **Create virtual environment:**
```bash
python -m venv venv
# Windows
venv\Scripts\activate
# Linux/Mac
source venv/bin/activate
```

3. **Install dependencies:**
```bash
pip install -r requirements.txt
```

4. **Set up environment variables:**
```bash
cp .env.example .env
# Edit .env with your configuration
```

5. **Initialize database:**
```bash
flask db init
flask db migrate -m "Initial migration"
flask db upgrade
```

6. **Run the server:**
```bash
python run.py
```

Backend will run on http://localhost:5000

## Frontend Setup

1. **Navigate to frontend directory:**
```bash
cd frontend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Run development server:**
```bash
npm run dev
```

Frontend will run on http://localhost:3000

## Database Schema

The application uses the following main models:
- **User** - User accounts
- **Portfolio** - User portfolios
- **Holding** - Portfolio holdings
- **Transaction** - Buy/sell transactions
- **Asset/Stock** - Stock information
- **MarketData** - Historical price data
- **Indicator** - Technical indicators
- **DataSource** - Market data providers
- **AnalysisConversation** - AI chat conversations
- **AIInteraction** - Individual AI messages
- **Report** - Generated reports

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Stocks
- `GET /api/stocks` - List stocks
- `GET /api/stocks/<symbol>` - Get stock details
- `GET /api/stocks/<symbol>/indicators` - Get stock indicators

### Portfolios
- `GET /api/portfolios` - List user portfolios
- `POST /api/portfolios` - Create portfolio
- `GET /api/portfolios/<id>` - Get portfolio details
- `POST /api/portfolios/<id>/transactions` - Add transaction

### AI Analyst
- `GET /api/ai/conversations` - List conversations
- `POST /api/ai/conversations` - Create conversation
- `POST /api/ai/conversations/<id>/messages` - Send message

### Reports
- `GET /api/reports` - List reports
- `POST /api/reports` - Generate report
- `GET /api/reports/<id>/download` - Download report

### Data Sources
- `GET /api/data-sources` - List data sources
- `POST /api/data-sources/<id>/sync` - Trigger sync

## Next Steps

1. Copy the React components from `my-project-design/src/sections/` to `frontend/src/components/`
2. Set up routing in `frontend/src/App.tsx`
3. Create API service layer in `frontend/src/services/`
4. Integrate components with API calls
5. Add authentication flow
6. Set up Celery workers for background tasks
7. Configure data ingestion jobs
8. Set up DSPy for AI optimization

## Development Notes

- Backend uses Flask with SQLAlchemy ORM
- Frontend uses React with TypeScript
- API uses JWT for authentication
- Celery handles background data sync tasks
- OpenAI API for AI responses
- ReportLab for PDF generation
