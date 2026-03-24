# ⚡ PromptForge — Frontend

## Run in 2 commands

```bash
npm install
npm run dev
```

Then open **http://localhost:5173**

---

## Requirements

- Node.js 18+ (https://nodejs.org)
- The FastAPI backend must be running on **http://localhost:8000**
  (see backend setup instructions in the full project README)

## API proxy

Vite is already configured to proxy `/api` → `http://localhost:8000`
so you won't hit any CORS issues during development.

## Production build

```bash
npm run build    # outputs to /dist
npm run preview  # preview the production build locally
```

## Folder structure

```
promptforge-frontend/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── App.jsx                         # Root app, layout, tab switching
    ├── main.jsx                        # React entry point
    ├── index.css                       # Tailwind + custom animations
    ├── components/
    │   ├── PromptInput.jsx             # Textarea, task selector, templates
    │   ├── OptimizationResults.jsx     # Optimized prompt + improvements
    │   ├── PromptScoreDisplay.jsx      # Radar chart + animated score bars
    │   ├── PromptComparisonView.jsx    # Side-by-side original vs optimized
    │   ├── PromptHistory.jsx           # Saved history with expand/delete
    │   └── LoadingSkeleton.jsx         # Shimmer skeleton during API calls
    ├── hooks/
    │   ├── usePromptOptimizer.js       # Calls /api/optimize-prompt
    │   └── usePromptHistory.js         # Calls /api/prompt-history
    └── services/
        └── api.js                      # Axios base config
```
