from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session
from typing import List, Optional
from datetime import date
from .. import schemas, crud, database

router = APIRouter(prefix="/transactions", tags=["Transactions"])

@router.get("", response_model=List[schemas.TransactionResponse])
def read_transactions(
    categorie_id: Optional[int] = Query(None, description="Filtrer par catégorie"),
    type: Optional[str] = Query(None, description="Filtrer par type (revenu/dépense)"),
    start_date: Optional[date] = Query(None, description="Date de début"),
    end_date: Optional[date] = Query(None, description="Date de fin"),
    search: Optional[str] = Query(None, description="Recherche dans la note"),
    db: Session = Depends(database.get_db)
):
    return crud.get_transactions(
        db,
        categorie_id=categorie_id,
        type_trans=type,
        start_date=start_date,
        end_date=end_date,
        search=search
    )

@router.post("", response_model=schemas.TransactionResponse, status_code=status.HTTP_201_CREATED)
def create_transaction(transaction: schemas.TransactionCreate, db: Session = Depends(database.get_db)):
    category = crud.get_category_by_id(db, transaction.categorie_id)
    if not category:
        raise HTTPException(status_code=400, detail="Catégorie spécifiée inexistante.")
    return crud.create_transaction(db, transaction)

@router.put("/{transaction_id}", response_model=schemas.TransactionResponse)
def update_transaction(transaction_id: int, transaction: schemas.TransactionUpdate, db: Session = Depends(database.get_db)):
    if transaction.categorie_id:
        category = crud.get_category_by_id(db, transaction.categorie_id)
        if not category:
            raise HTTPException(status_code=400, detail="Catégorie spécifiée inexistante.")
    
    updated = crud.update_transaction(db, transaction_id, transaction)
    if not updated:
        raise HTTPException(status_code=404, detail="Transaction non trouvée.")
    return updated

@router.delete("/{transaction_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_transaction(transaction_id: int, db: Session = Depends(database.get_db)):
    success = crud.delete_transaction(db, transaction_id)
    if not success:
        raise HTTPException(status_code=404, detail="Transaction non trouvée.")
    return None
