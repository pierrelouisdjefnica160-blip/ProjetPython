from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import RedirectResponse
from .database import engine, Base
from .routers import categories, transactions, statistics

# Initialize DB tables
Base.metadata.create_all(bind=engine)

tags_metadata = [
    {
        "name": "categories",
        "description": "Gestion des catégories de dépenses et revenus (CRUD).",
    },
    {
        "name": "transactions",
        "description": "Gestion des transactions de budget avec filtres.",
    },
    {
        "name": "statistics",
        "description": "Calculs des statistiques mensuelles et répartition par catégorie.",
    },
]

app = FastAPI(
    title="Suivi de Budget Personnel - API",
    description="API RESTful FastAPI pour la gestion de budget personnel, catégories, transactions et statistiques.",
    version="1.0.0",
    openapi_tags=tags_metadata,
)

# Enable CORS for Next.js / React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all origins for local dev
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(categories.router)
app.include_router(transactions.router)
app.include_router(statistics.router)

@app.get("/", include_in_schema=False)
def read_root():
    return RedirectResponse(url="/docs")

