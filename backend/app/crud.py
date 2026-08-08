from sqlalchemy.orm import Session
from sqlalchemy import func, extract
from datetime import date, datetime
from typing import Optional, List
from . import models, schemas

# --- Categories CRUD ---

def get_categories(db: Session):
    return db.query(models.Categorie).order_by(models.Categorie.nom.asc()).all()

def get_category_by_id(db: Session, category_id: int):
    return db.query(models.Categorie).filter(models.Categorie.id == category_id).first()

def get_category_by_name(db: Session, nom: str):
    return db.query(models.Categorie).filter(models.Categorie.nom == nom).first()

def create_category(db: Session, category: schemas.CategorieCreate):
    db_category = models.Categorie(nom=category.nom, couleur=category.couleur)
    db.add(db_category)
    db.commit()
    db.refresh(db_category)
    return db_category

def update_category(db: Session, category_id: int, category: schemas.CategorieUpdate):
    db_category = get_category_by_id(db, category_id)
    if not db_category:
        return None
    if category.nom is not None:
        db_category.nom = category.nom
    if category.couleur is not None:
        db_category.couleur = category.couleur
    db.commit()
    db.refresh(db_category)
    return db_category

def delete_category(db: Session, category_id: int):
    db_category = get_category_by_id(db, category_id)
    if db_category:
        db.delete(db_category)
        db.commit()
        return True
    return False


# --- Transactions CRUD ---

def get_transactions(
    db: Session,
    categorie_id: Optional[int] = None,
    type_trans: Optional[str] = None,
    start_date: Optional[date] = None,
    end_date: Optional[date] = None,
    search: Optional[str] = None
):
    query = db.query(models.Transaction)
    
    if categorie_id:
        query = query.filter(models.Transaction.categorie_id == categorie_id)
    if type_trans:
        query = query.filter(models.Transaction.type == type_trans)
    if start_date:
        query = query.filter(models.Transaction.date >= start_date)
    if end_date:
        query = query.filter(models.Transaction.date <= end_date)
    if search:
        query = query.filter(models.Transaction.note.ilike(f"%{search}%"))
        
    return query.order_by(models.Transaction.date.desc(), models.Transaction.id.desc()).all()

def get_transaction_by_id(db: Session, transaction_id: int):
    return db.query(models.Transaction).filter(models.Transaction.id == transaction_id).first()

def create_transaction(db: Session, transaction: schemas.TransactionCreate):
    db_transaction = models.Transaction(
        montant=transaction.montant,
        type=transaction.type,
        categorie_id=transaction.categorie_id,
        date=transaction.date,
        note=transaction.note
    )
    db.add(db_transaction)
    db.commit()
    db.refresh(db_transaction)
    return db_transaction

def update_transaction(db: Session, transaction_id: int, transaction: schemas.TransactionUpdate):
    db_transaction = get_transaction_by_id(db, transaction_id)
    if not db_transaction:
        return None
    if transaction.montant is not None:
        db_transaction.montant = transaction.montant
    if transaction.type is not None:
        db_transaction.type = transaction.type
    if transaction.categorie_id is not None:
        db_transaction.categorie_id = transaction.categorie_id
    if transaction.date is not None:
        db_transaction.date = transaction.date
    if transaction.note is not None:
        db_transaction.note = transaction.note
    db.commit()
    db.refresh(db_transaction)
    return db_transaction

def delete_transaction(db: Session, transaction_id: int):
    db_transaction = get_transaction_by_id(db, transaction_id)
    if db_transaction:
        db.delete(db_transaction)
        db.commit()
        return True
    return False


# --- Statistics Calculations ---

def get_monthly_statistics(db: Session):
    # Query transactions and group by strftime('%Y-%m', date)
    transactions = db.query(models.Transaction).all()
    monthly_data = {}
    
    for t in transactions:
        month_key = t.date.strftime("%Y-%m")
        if month_key not in monthly_data:
            monthly_data[month_key] = {"revenus": 0.0, "depenses": 0.0}
        
        # normalize type check ('revenu' or 'dépense' / 'depense')
        t_type = t.type.lower().strip()
        if t_type in ["revenu", "income"]:
            monthly_data[month_key]["revenus"] += t.montant
        else:
            monthly_data[month_key]["depenses"] += t.montant
            
    sorted_months = sorted(monthly_data.keys())
    result = []
    for month_key in sorted_months:
        rev = round(monthly_data[month_key]["revenus"], 2)
        dep = round(monthly_data[month_key]["depenses"], 2)
        result.append(schemas.StatistiqueMensuelle(
            mois=month_key,
            revenus=rev,
            depenses=dep,
            solde=round(rev - dep, 2)
        ))
    return result

def get_category_statistics(db: Session):
    # Sum expenses per category
    categories = get_categories(db)
    result = []
    
    for cat in categories:
        # Sum transactions of type 'dépense' for this category
        expense_sum = db.query(func.sum(models.Transaction.montant)).filter(
            models.Transaction.categorie_id == cat.id,
            models.Transaction.type.ilike("%d%pense%")  # matches dépense / depense
        ).scalar() or 0.0
        
        result.append(schemas.StatistiqueCategorie(
            categorie_id=cat.id,
            categorie_nom=cat.nom,
            couleur=cat.couleur,
            total=round(expense_sum, 2)
        ))
    return result
