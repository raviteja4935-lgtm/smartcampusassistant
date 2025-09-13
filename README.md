# 🎓 Smart Campus Assistant

An AI-powered chatbot for campus information queries (schedules, dining, library, admin).

## 🚀 Setup

### Backend
```bash
cd backend
sqlite3 campus.db < sample_data.sql
uvicorn main:app --reload
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

Visit: `http://localhost:5173`
