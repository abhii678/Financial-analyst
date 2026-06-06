# Finassist - AI-Powered Financial Analysis Platform

A Flask-based web application that combines real-time stock data analysis with AI-driven insights using DSPy and OpenAI.

## Tech Stack

### Backend
- **Flask** - Web framework
- **SQLAlchemy** - ORM for database
- **DSPy** - Prompt optimization and AI reasoning
- **OpenAI** - LLM integration
- **Celery** - Background tasks for data ingestion
- **Pandas/NumPy** - Financial calculations
- **ReportLab** - PDF generation

### Frontend
- **React** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS v4** - Styling
- **Vite** - Build tool
- **React Router** - Routing
- **Recharts** - Data visualization

## Project Structure

```
finassist/
├── backend/          # Flask application
│   ├── app/
│   │   ├── api/     # REST API endpoints
│   │   ├── models/  # Database models
│   │   ├── services/ # Business logic
│   │   ├── ai/      # DSPy and AI integration
│   │   └── tasks/   # Celery background tasks
│   ├── migrations/  # Database migrations
│   └── tests/       # Backend tests
├── frontend/        # React application
│   ├── src/
│   │   ├── components/ # React components
│   │   ├── pages/      # Page components
│   │   ├── services/   # API services
│   │   └── utils/     # Utilities
│   └── public/
└── docs/            # Documentation
```

## Getting Started

### Backend Setup

```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
flask db upgrade
flask run
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

## Features

- Real-time stock data ingestion and storage
- Market dashboard with 50+ equities
- Portfolio management and optimization
- AI-powered conversational analysis
- Automated PDF report generation
- AI evaluation and safety monitoring
