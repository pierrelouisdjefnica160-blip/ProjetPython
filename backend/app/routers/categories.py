from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from .. import schemas, crud, database

router = APIRouter(prefix="/categories", tags=["Catégories"])

@router.get("", response_model=List[schemas.CategorieResponse])
def read_categories(db: Session = Depends(database.get_db)):
    return crud.get_categories(db)

@router.post("", response_model=schemas.CategorieResponse, status_code=status.HTTP_201_CREATED)
def create_category(category: schemas.CategorieCreate, db: Session = Depends(database.get_db)):
    existing = crud.get_category_by_name(db, category.nom)
    if existing:
        raise HTTPException(status_code=400, detail="Une catégorie avec ce nom existe déjà.")
    return crud.create_category(db, category)

@router.put("/{category_id}", response_model=schemas.CategorieResponse)
def update_category(category_id: int, category: schemas.CategorieUpdate, db: Session = Depends(database.get_db)):
    updated = crud.update_category(db, category_id, category)
    if not updated:
        raise HTTPException(status_code=404, detail="Catégorie non trouvée.")
    return updated

@router.delete("/{category_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_category(category_id: int, db: Session = Depends(database.get_db)):
    success = crud.delete_category(db, category_id)
    if not success:
        raise HTTPException(status_code=404, detail="Catégorie non trouvée.")
    return None
