from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List
from .. import schemas, crud, database

router = APIRouter(prefix="/statistiques", tags=["Statistiques"])

@router.get("/mensuelles", response_model=List[schemas.StatistiqueMensuelle])
def get_monthly_stats(db: Session = Depends(database.get_db)):
    return crud.get_monthly_statistics(db)

@router.get("/categories", response_model=List[schemas.StatistiqueCategorie])
def get_category_stats(db: Session = Depends(database.get_db)):
    return crud.get_category_statistics(db)
