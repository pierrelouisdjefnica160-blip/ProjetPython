from sqlalchemy import Column, Integer, String, Float, Date, ForeignKey
from sqlalchemy.orm import relationship
from .database import Base

class Categorie(Base):
    __tablename__ = "categories"

    id = Column(Integer, primary_key=True, index=True)
    nom = Column(String, unique=True, index=True, nullable=False)
    couleur = Column(String, nullable=False, default="#3b82f6")  # Hex color code e.g. #ef4444

    transactions = relationship("Transaction", back_populates="categorie", cascade="all, delete-orphan")


class Transaction(Base):
    __tablename__ = "transactions"

    id = Column(Integer, primary_key=True, index=True)
    montant = Column(Float, nullable=False)
    type = Column(String, nullable=False)  # 'revenu' or 'dépense'
    categorie_id = Column(Integer, ForeignKey("categories.id", ondelete="CASCADE"), nullable=False)
    date = Column(Date, nullable=False)
    note = Column(String, nullable=True)

    categorie = relationship("Categorie", back_populates="transactions")
