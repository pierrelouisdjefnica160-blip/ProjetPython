import sys
import os
from datetime import date, timedelta

# Ensure parent path is in python path
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from app.database import SessionLocal, engine, Base
from app import models

def seed_db():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()

    try:
        # Check if database already has categories
        if db.query(models.Categorie).count() > 0:
            print("Base de données déjà initialisée.")
            return

        print("Seeding database with default categories and sample transactions...")

        # 1. Categories
        categories_data = [
            {"nom": "Salaire & Revenus", "couleur": "Vert"},
            {"nom": "Alimentation", "couleur": "Orange"},
            {"nom": "Logement & Charges", "couleur": "Indigo"},
            {"nom": "Transports", "couleur": "Bleu"},
            {"nom": "Loisirs & Sorties", "couleur": "Rose"},
            {"nom": "Achats & High-Tech", "couleur": "Violet"},
            {"nom": "Santé & Bien-être", "couleur": "Turquoise"},
        ]


        cat_models = {}
        for c in categories_data:
            cat = models.Categorie(nom=c["nom"], couleur=c["couleur"])
            db.add(cat)
            db.flush()
            cat_models[c["nom"]] = cat.id

        # 2. Sample Transactions
        transactions_data = [
            # Current Month (August 2026)
            {"montant": 2800.0, "type": "revenu", "cat": "Salaire & Revenus", "date": date(2026, 8, 1), "note": "Salaire du mois d'Août"},
            {"montant": 750.0, "type": "dépense", "cat": "Logement & Charges", "date": date(2026, 8, 2), "note": "Loyer mensuel"},
            {"montant": 85.50, "type": "dépense", "cat": "Alimentation", "date": date(2026, 8, 3), "note": "Courses hebdomadaires"},
            {"montant": 45.0, "type": "dépense", "cat": "Transports", "date": date(2026, 8, 4), "note": "Plein d'essence"},
            {"montant": 120.0, "type": "dépense", "cat": "Loisirs & Sorties", "date": date(2026, 8, 5), "note": "Restaurant entre amis"},

            # July 2026
            {"montant": 2800.0, "type": "revenu", "cat": "Salaire & Revenus", "date": date(2026, 7, 1), "note": "Salaire Juillet"},
            {"montant": 750.0, "type": "dépense", "cat": "Logement & Charges", "date": date(2026, 7, 2), "note": "Loyer Juillet"},
            {"montant": 320.0, "type": "dépense", "cat": "Alimentation", "date": date(2026, 7, 10), "note": "Supermarché & Primeur"},
            {"montant": 299.99, "type": "dépense", "cat": "Achats & High-Tech", "date": date(2026, 7, 15), "note": "Nouvel écran PC"},
            {"montant": 60.0, "type": "dépense", "cat": "Santé & Bien-être", "date": date(2026, 7, 20), "note": "Pharmacie et consultation"},

            # June 2026
            {"montant": 2800.0, "type": "revenu", "cat": "Salaire & Revenus", "date": date(2026, 6, 1), "note": "Salaire Juin"},
            {"montant": 450.0, "type": "revenu", "cat": "Salaire & Revenus", "date": date(2026, 6, 15), "note": "Mission freelance bonus"},
            {"montant": 750.0, "type": "dépense", "cat": "Logement & Charges", "date": date(2026, 6, 2), "note": "Loyer Juin"},
            {"montant": 280.0, "type": "dépense", "cat": "Alimentation", "date": date(2026, 6, 12), "note": "Courses alimentaires"},
            {"montant": 180.0, "type": "dépense", "cat": "Loisirs & Sorties", "date": date(2026, 6, 22), "note": "Week-end camping"},

            # May 2026
            {"montant": 2800.0, "type": "revenu", "cat": "Salaire & Revenus", "date": date(2026, 5, 1), "note": "Salaire Mai"},
            {"montant": 750.0, "type": "dépense", "cat": "Logement & Charges", "date": date(2026, 5, 2), "note": "Loyer Mai"},
            {"montant": 210.0, "type": "dépense", "cat": "Transports", "date": date(2026, 5, 14), "note": "Abonnement train annuel"},
            {"montant": 310.0, "type": "dépense", "cat": "Alimentation", "date": date(2026, 5, 18), "note": "Courses mois de mai"},
        ]

        for t in transactions_data:
            trans = models.Transaction(
                montant=t["montant"],
                type=t["type"],
                categorie_id=cat_models[t["cat"]],
                date=t["date"],
                note=t["note"]
            )
            db.add(trans)

        db.commit()
        print("Base de données initialisée avec succès !")

    except Exception as e:
        db.rollback()
        print(f"Erreur lors du seeding: {e}")
    finally:
        db.close()

if __name__ == "__main__":
    seed_db()
