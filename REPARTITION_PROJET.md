# 📋 Répartition Officielle et Guide GitHub pour le Devoir Python

Ce document permet de séparer le projet en **3 parties distinctes** pour chaque membre du groupe, avec les instructions pour que chacun puisse créer son propre dépôt GitHub ou utiliser le projet principal.

---

## 👨‍💻 ÉTUDIANT 1 : Backend FastAPI, Base SQLite & Agrégats API

### 📄 Fichiers & Responsabilités de l'Étudiant 1
* **`backend/app/models.py`** : Modèles SQLAlchemy (`Transaction`, `Categorie`).
* **`backend/app/database.py`** : Configuration de la connexion SQLite (`budget.db`).
* **`backend/app/schemas.py`** : Schémas Pydantic v2 (Validation des données API et gestion des couleurs par nom).
* **`backend/app/crud.py`** : Requêtes d'accès à la base de données, filtres et calculs des agrégats mensuels/catégories.
* **`backend/app/routers/`** : Endpoints REST (`categories.py`, `transactions.py`, `statistics.py`).
* **`backend/app/seed.py`** : Script d'initialisation des données de test.
* **`backend/app/main.py`** : Configuration du serveur FastAPI, CORS et documentation Swagger.
* **`backend/requirements.txt`** : Dépendances Python (FastAPI, SQLAlchemy, Uvicorn, Pydantic).

### 🚀 Procédure pour l'Étudiant 1 (Dépôt GitHub Backend)
1. Ouvrir le dossier `backend` dans un terminal.
2. Initialiser Git et effectuer le premier commit :
   ```bash
   git init
   git add .
   git commit -m "feat(backend): Implémentation complète de l'API FastAPI, modèles DB et agrégats"
   ```
3. Créer un dépôt sur GitHub (ex: `devoir-python-backend`) et le lier :
   ```bash
   git branch -M main
   git remote add origin https://github.com/VOTRE_PSEUDO/devoir-python-backend.git
   git push -u origin main
   ```
4. **Pour tester localement** :
   ```bash
   pip install -r requirements.txt
   python -m app.seed
   python -m uvicorn app.main:app --reload --port 8001
   ```
   > Docs Swagger : `http://localhost:8001/docs`

---

## 👩‍💻 ÉTUDIANT 2 : Frontend Saisie, Liste Interactive & Gestion des Catégories

### 📄 Fichiers & Responsabilités de l'Étudiant 2
* **`frontend/src/components/TransactionFormModal.tsx`** : Formulaire modal d'ajout et de modification de transactions.
* **`frontend/src/components/TransactionList.tsx`** : Tableau interactif avec affichage dynamique des pilules de catégories.
* **`frontend/src/components/TransactionFilters.tsx`** : Barre de filtres (recherche texte, filtre par date, type et catégorie).
* **`frontend/src/components/CategoryManager.tsx`** : Interface d'administration des catégories avec choix des couleurs par **Nom de couleur** (*Bleu, Vert, Rouge, etc.*).
* **`frontend/src/services/api.ts`** : Couche réseau d'intégration avec l'API Backend REST.
* **`frontend/src/utils/colors.ts`** : Gestionnaire des noms de couleurs et conversion HEX.

### 🚀 Procédure pour l'Étudiant 2 (Dépôt GitHub Saisie & Liste)
1. Préparer les composants de gestion/saisie frontend.
2. Initialiser Git et effectuer le commit :
   ```bash
   git init
   git add .
   git commit -m "feat(frontend): Composants de saisie, liste interactive des transactions et gestion des catégories par couleur"
   ```
3. Créer un dépôt sur GitHub (ex: `devoir-python-frontend-saisie`) et le lier :
   ```bash
   git branch -M main
   git remote add origin https://github.com/VOTRE_PSEUDO/devoir-python-frontend-saisie.git
   git push -u origin main
   ```

---

## 👑 ÉTUDIANT 3 (VOUS) : Frontend Visualisation Dashboard & Dépôt Principal Complet

### 📄 Fichiers & Responsabilités de l'Étudiant 3
* **`frontend/src/components/DashboardView.tsx`** : Page d'accueil du Dashboard récapitulatif.
* **`frontend/src/components/KpiCards.tsx`** : Cartes de synthèse financière (Solde total, Revenus, Dépenses).
* **`frontend/src/components/MonthlyChart.tsx`** : Graphique d'évolution mensuelle des flux (`BarChart` Recharts).
* **`frontend/src/components/CategoryPieChart.tsx`** : Graphique camembert de répartition des dépenses (`PieChart` Recharts).
* **`frontend/src/components/Navbar.tsx`** & **`App.tsx`** : Navigation, disposition globale et intégration complète.
* **`README.md`** & **`REPARTITION_PROJET.md`** : Documentation du projet.

### 🚀 Procédure pour Vous (Dépôt Principal Complet)
Vous hébergez le **dépôt central (monorepo)** contenant l'intégralité du projet fonctionnel (Backend + Frontend).

1. Ouvrir le dossier racine `Devoir python` dans un terminal.
2. Initialiser Git et valider l'ensemble du projet :
   ```bash
   git init
   git add .
   git commit -m "feat: Projet complet Suivi de Budget Personnel (FastAPI + React + Recharts)"
   ```
3. Publier votre dépôt principal sur GitHub :
   ```bash
   git branch -M main
   git remote add origin https://github.com/VOTRE_PSEUDO/Devoir-python-budget.git
   git push -u origin main
   ```

---

## 🔄 Comment l'Étudiant 1 et l’Étudiant 2 peuvent cloner votre projet principal

L'Étudiant 1 et l'Étudiant 2 peuvent simplement cloner votre dépôt principal pour faire tourner l'application complète sur leur ordinateur :

```bash
# Cloner le projet complet
git clone https://github.com/VOTRE_PSEUDO/Devoir-python-budget.git
cd Devoir-python-budget

# 1. Lancer le backend (Terminal 1)
cd backend
pip install -r requirements.txt
python -m app.seed
python -m uvicorn app.main:app --reload --port 8001

# 2. Lancer le frontend (Terminal 2)
cd ../frontend
npm install
npm run dev
```

---

## 🤝 Workflow Collaboratif GitHub (Travail en Groupe sur le Même Dépôt)

Si vous souhaitez que tout le groupe contribue directement sur **votre dépôt GitHub principal** :

### 1. Ajouter les membres comme Collaborateurs sur GitHub
1. Allez sur votre dépôt GitHub (`https://github.com/VOTRE_PSEUDO/Devoir-python-budget`).
2. Cliquez sur **Settings** (Paramètres) > **Collaborators** (Collaborateurs).
3. Cliquez sur **Add people** et ajoutez les identifiants GitHub de l'**Étudiant 1** et de l'**Étudiant 2**.

---

### 2. Workflow pour l'Étudiant 1 (Partie Backend)
L'Étudiant 1 clone le dépôt et travaille sur sa propre branche :
```bash
# 1. Cloner le projet
git clone https://github.com/VOTRE_PSEUDO/Devoir-python-budget.git
cd Devoir-python-budget

# 2. Créer sa branche dédiée
git checkout -b etudiant1-backend

# 3. Effectuer ses modifications ou ajouts dans le dossier backend/
git add backend/
git commit -m "feat(backend): Mises à jour endpoints et agrégats"

# 4. Pousser sa branche sur GitHub
git push origin etudiant1-backend
```
> 💡 Sur GitHub, l'Étudiant 1 peut cliquer sur **Compare & Pull Request** pour fusionner sa branche dans `main`.

---

### 3. Workflow pour l'Étudiant 2 (Partie Formulaires & Liste)
L'Étudiant 2 clone le dépôt et travaille sur sa branche dédiée :
```bash
# 1. Cloner le projet
git clone https://github.com/VOTRE_PSEUDO/Devoir-python-budget.git
cd Devoir-python-budget

# 2. Créer sa branche dédiée
git checkout -b etudiant2-saisie

# 3. Effectuer ses modifications dans le dossier frontend/src/components/
git add frontend/
git commit -m "feat(frontend): Mises à jour formulaires et liste de transactions"

# 4. Pousser sa branche sur GitHub
git push origin etudiant2-saisie
```
> 💡 Sur GitHub, l'Étudiant 2 peut cliquer sur **Compare & Pull Request** pour demander la fusion dans `main`.

---

### 4. Resynchroniser son travail (Pour tous les étudiants)
Avant de commencer à travailler sur une nouvelle fonctionnalité, chaque étudiant met à jour son projet local :
```bash
git checkout main
git pull origin main
```

