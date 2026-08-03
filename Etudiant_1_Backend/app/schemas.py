from pydantic import BaseModel, Field
from datetime import date
from typing import Optional, List

# --- Categorie Schemas ---
class CategorieBase(BaseModel):
    nom: str
    couleur: str = Field(
        default="Bleu",
        description="Nom de la couleur (ex: Bleu, Vert, Rouge, Orange, Violet, Rose, Indigo, Turquoise, Lime, Gris) ou code Hex (#3b82f6)"
    )

class CategorieCreate(CategorieBase):
    pass

class CategorieUpdate(BaseModel):
    nom: Optional[str] = None
    couleur: Optional[str] = Field(
        default=None,
        description="Nom de la couleur (ex: Bleu, Vert, Rouge...) ou code Hex"
    )

class CategorieResponse(CategorieBase):
    id: int

    class Config:
        from_attributes = True


# --- Transaction Schemas ---
class TransactionBase(BaseModel):
    montant: float
    type: str  # 'revenu' or 'dépense'
    categorie_id: int
    date: date
    note: Optional[str] = None

class TransactionCreate(TransactionBase):
    pass

class TransactionUpdate(BaseModel):
    montant: Optional[float] = None
    type: Optional[str] = None
    categorie_id: Optional[int] = None
    date: Optional[date] = None
    note: Optional[str] = None

class TransactionResponse(TransactionBase):
    id: int
    categorie: Optional[CategorieResponse] = None

    class Config:
        from_attributes = True

# --- Statistics Schemas ---
class StatistiqueMensuelle(BaseModel):
    mois: str  # YYYY-MM format
    revenus: float
    depenses: float
    solde: float

class StatistiqueCategorie(BaseModel):
    categorie_id: int
    categorie_nom: str
    couleur: str
    total: float
