# 📊 Suivi de Budget Personnel (Groupe D)

Projet académique complet **React + FastAPI + SQLite** pour le suivi des revenus et dépenses au quotidien avec agrégats et graphiques de visualisation.

---

## 👥 Répartition officielle des tâches (3 Étudiants)

| Étudiant | Rôle & Responsabilité | Fonctionnalités & Livrables | Fichiers Clés |
| :--- | :--- | :--- | :--- |
| **👨‍💻 Étudiant 1** | **Backend & Agrégats** | • Modèles SQLAlchemy (`Transaction`, `Catégorie`)<br>• Endpoints CRUD complets (`/transactions`, `/categories`)<br>• API d'agrégats (`/statistiques/mensuelles`, `/statistiques/categories`) | `backend/app/models.py`<br>`backend/app/crud.py`<br>`backend/app/routers/` |
| **👩‍💻 Étudiant 2** | **Frontend Saisie & Liste** | • Formulaire d'ajout & modification de transaction<br>• Liste interactive des transactions avec barres de filtres<br>• Interface d'administration CRUD des catégories | `frontend/src/components/TransactionFormModal.tsx`<br>`frontend/src/components/TransactionList.tsx`<br>`frontend/src/components/CategoryManager.tsx` |
| **👨‍💻 Étudiant 3** | **Frontend Visualisation** | • Dashboard récapitulatif (KPI Solde, Revenus, Dépenses)<br>• Graphique d'évolution mensuelle (Recharts BarChart)<br>• Graphique de répartition par catégorie (Recharts PieChart) | `frontend/src/components/DashboardView.tsx`<br>`frontend/src/components/MonthlyChart.tsx`<br>`frontend/src/components/CategoryPieChart.tsx` |

---

## 🛠️ Stack Technique

- **Backend** : FastAPI, Python 3.10+, SQLAlchemy, Pydantic v2, Uvicorn
- **Base de données** : SQLite (`budget.db`)
- **Frontend** : React 19, Vite, TypeScript, Recharts, Lucide Icons, Modern CSS

---

## 🚀 Guide de démarrage rapide

### 1. Démarrer le Backend FastAPI (Port 8001)

```bash
# Se placer dans le dossier backend
cd backend

# Installer les dépendances Python
pip install -r requirements.txt

# Initialiser la base de données SQLite avec des données de test
python -m app.seed

# Lancer le serveur uvicorn
python -m uvicorn app.main:app --reload --port 8001
```
> 📍 **Documentation Swagger interactive** : `http://localhost:8001/docs`


---

### 2. Démarrer le Frontend React / Vite (Port 5173)

```bash
# Se placer dans le dossier frontend
cd frontend

# Installer les packages node
npm install

# Démarrer le serveur de développement
npm run dev
```
> 📍 **Application Web** : `http://localhost:5173`

---

## 📋 Endpoints de l'API REST (FastAPI)

### 💳 Transactions (`/transactions`)
- `GET /transactions` : Liste des transactions (Supporte `categorie_id`, `type`, `start_date`, `end_date`, `search`)
- `POST /transactions` : Créer une nouvelle transaction
- `PUT /transactions/{id}` : Modifier une transaction existante
- `DELETE /transactions/{id}` : Supprimer une transaction

### 🏷️ Catégories (`/categories`)
- `GET /categories` : Liste de toutes les catégories
- `POST /categories` : Créer une catégorie (Nom + Couleur Hex)
- `PUT /categories/{id}` : Modifier une catégorie
- `DELETE /categories/{id}` : Supprimer une catégorie

### 📈 Statistiques & Agrégats (`/statistiques`)
- `GET /statistiques/mensuelles` : Agrégats mensuels (Revenus, Dépenses, Solde = Revenus - Dépenses)
- `GET /statistiques/categories` : Somme totale des dépenses ventilée par catégorie
