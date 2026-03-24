# ⚡ PromptForge – AI Prompt Optimizer

Full-stack AI web app: React + FastAPI + MongoDB + OpenAI.

---

## 📁 Project Structure

```
promptforge/
├── backend/
│   ├── main.py
│   ├── config.py
│   ├── requirements.txt
│   ├── .env.example          ← copy to .env and fill in keys
│   ├── routers/
│   │   ├── prompt_router.py
│   │   └── history_router.py
│   ├── services/
│   │   ├── prompt_optimizer.py
│   │   └── history_service.py
│   ├── models/
│   │   └── prompt_model.py
│   └── database/
│       └── connection.py
└── frontend/
    ├── index.html
    ├── vite.config.js
    ├── tailwind.config.js
    └── src/
        ├── App.jsx
        ├── main.jsx
        ├── index.css
        ├── components/
        │   ├── PromptInput.jsx
        │   ├── OptimizationResults.jsx
        │   ├── PromptScoreDisplay.jsx
        │   ├── PromptComparisonView.jsx
        │   ├── PromptHistory.jsx
        │   └── LoadingSkeleton.jsx
        ├── hooks/
        │   ├── usePromptOptimizer.js
        │   └── usePromptHistory.js
        └── services/
            └── api.js
```

---

## 🚀 Setup Instructions

### Step 1 – Backend

```bash
cd backend

# 1. Create virtual environment
python -m venv venv

# 2. Activate it
# On Mac/Linux:
source venv/bin/activate
# On Windows:
venv\Scripts\activate

# 3. Install dependencies
pip install -r requirements.txt
pip install pydantic-settings   # required for config.py

# 4. Set up environment variables
cp .env.example .env
# Edit .env and fill in your keys (see below)

# 5. Start the server
uvicorn main:app --reload --port 8000
```

### Step 2 – Frontend

```bash
cd frontend

# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev
```

Open **http://localhost:5173** in your browser.

---

## 🔑 Environment Variables (backend/.env)

```env
OPENAI_API_KEY=sk-your-openai-key-here
MONGODB_URL=mongodb+srv://user:pass@cluster.mongodb.net/promptforge
DB_NAME=promptforge
```

**Getting an OpenAI key:** https://platform.openai.com/api-keys

**Getting MongoDB Atlas (free):**
1. Go to https://mongodb.com/atlas
2. Create a free M0 cluster
3. Create a database user
4. Go to Network Access → Add IP → 0.0.0.0/0
5. Click Connect → Driver → copy the connection string
6. Replace `<password>` with your DB user password

---

## 🔌 API Endpoints

| Method | Endpoint              | Description                   |
|--------|-----------------------|-------------------------------|
| POST   | /api/optimize-prompt  | Analyze & optimize a prompt   |
| GET    | /api/prompt-history   | Get optimization history      |
| DELETE | /api/prompt-history/{id} | Delete a history item      |
| GET    | /docs                 | Auto-generated Swagger UI     |

---

## ✅ Testing the API

Once backend is running, open http://localhost:8000/docs for Swagger UI.

Or test with curl:
```bash
curl -X POST http://localhost:8000/api/optimize-prompt \
  -H "Content-Type: application/json" \
  -d '{"original_prompt": "write code", "task_type": "coding"}'
```

---

## 🌐 Deployment

**Backend → Render.com**
- Build command: `pip install -r requirements.txt && pip install pydantic-settings`
- Start command: `uvicorn main:app --host 0.0.0.0 --port $PORT`
- Add environment variables in Render dashboard

**Frontend → Vercel.com**
- Import GitHub repo
- Framework: Vite
- Add env var: `VITE_API_URL=https://your-render-url.onrender.com/api`
