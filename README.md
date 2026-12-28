# Coffee Blend — Next.js + FastAPI

Coffee Blend website converted from static HTML/CSS/JS into:

- **Frontend:** Next.js (App Router) — `frontend/`
- **Backend:** FastAPI (Python) — `backend/`

All pages, design, text, images, and interactions are preserved.

## Project Structure

```
coffee/
├── frontend/
│   ├── public/
│   │   ├── css/          # Stylesheets
│   │   ├── fonts/        # Icon/font assets
│   │   ├── images/       # Site images
│   │   └── vendor/       # jQuery/Bootstrap/plugin libraries
│   ├── src/
│   │   ├── app/          # Next.js routes (one folder per page)
│   │   ├── components/   # Navbar, Footer, Loader, SiteEffects
│   │   └── lib/          # FastAPI API client
│   ├── jsconfig.json
│   ├── next.config.mjs
│   └── package.json
├── backend/
│   ├── app/
│   │   ├── main.py       # FastAPI app + CORS
│   │   ├── config.py
│   │   ├── database.py   # SQLite storage
│   │   ├── schemas.py
│   │   ├── data.py       # Product & blog data
│   │   └── routers/      # appointments, contact, orders, catalog
│   ├── requirements.txt
│   └── .venv/
├── LICENSE
└── README.md
```

## Run the Backend (FastAPI)

```powershell
cd backend
.\.venv\Scripts\python -m uvicorn app.main:app --host 127.0.0.1 --port 8000
```

- API: http://localhost:8000
- Docs: http://localhost:8000/docs
- Health: http://localhost:8000/api/health

First-time setup (if `.venv` does not exist):

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\python -m pip install -r requirements.txt
```

## Run the Frontend (Next.js)

```powershell
cd frontend
npm install
npm run dev
```

- Website: http://localhost:3000 (or the port shown in the terminal, e.g. 3001)

Production build (fastest — all pages are pre-rendered with SSG/SSR and served as static HTML):

```powershell
npm run build
npx next start -p 3001
```

> Use production mode instead of `npm run dev` for fast rendering. In dev mode Next.js compiles each page on first visit, which feels slow. The production build pre-renders every page (see `○ (Static)` in build output) and the vendor libraries are bundled into a single `public/vendor/vendor.bundle.js` loaded before hydration.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| POST | `/api/appointments` | Book a table form |
| GET | `/api/appointments` | List appointment requests |
| POST | `/api/contact` | Contact form |
| GET | `/api/contact` | List contact messages |
| POST | `/api/orders` | Checkout "Place an order" |
| GET | `/api/orders` | List orders |
| GET | `/api/products` | Product catalog |
| GET | `/api/products/{id}` | Single product |
| GET | `/api/blog-posts` | Blog posts |
| GET | `/api/blog-posts/{id}` | Single blog post |

## Frontend Environment Variable

By default the frontend calls `http://localhost:8000`. To change it, create `frontend/.env.local`:

```
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## Pages

`/` · `/menu` · `/services` · `/blog` · `/blog-single` · `/about` · `/shop` · `/product-single` · `/cart` · `/checkout` · `/contact`
