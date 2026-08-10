# 👨‍💻 Partie 1 : Backend FastAPI, Base SQLite & Agrégats API

**Attribué à : Étudiant 1**

Ce dossier contient l'ensemble du code Backend Python pour la gestion du budget personnel.

---

## 📂 Fichiers Clés de cette partie :
- `app/models.py` : Modèles ORM SQLAlchemy (`Transaction`, `Categorie`)
- `app/database.py` : Connexion à la base de données SQLite (`budget.db`)
- `app/schemas.py` : Schémas Pydantic v2 (Gestion des données et des couleurs par nom)
- `app/crud.py` : Logique d'accès DB et calcul des agrégats mensuels et catégories
- `app/routers/` : Endpoints REST (`categories.py`, `transactions.py`, `statistics.py`)
- `app/seed.py` : Script d'initialisation des données de test
- `app/main.py` : Application FastAPI, middlewares CORS et documentation Swagger UI
- `requirements.txt` : Dépendances Python nécessaires

---

## 🚀 Procédure pour Pousser sur votre GitHub (Étudiant 1) :

1. Ouvrez ce dossier `Etudiant_1_Backend` dans votre VS Code ou terminal.
2. Exécutez les commandes Git suivantes :
   ```bash
   git init
   git add .
   git commit -m "feat(backend): Modèles DB, agrégats et endpoints API REST FastAPI"
   git branch -M main
   git remote add origin https://github.com/VOTRE_PSEUDO/devoir-python-backend.git
   git push -u origin main
   ```

---

## ⚙️ Comment Tester Localement :

```bash
# 1. Installer les dépendances
pip install -r requirements.txt

# 2. Initialiser la base de données SQLite avec des données de démonstration
python -m app.seed

# 3. Lancer le serveur uvicorn
python -m uvicorn app.main:app --reload --port 8001
```

> 📍 **Documentation interactive Swagger** : `http://localhost:8001/docs`
