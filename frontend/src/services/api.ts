import type {
  Categorie,
  CategorieCreate,
  CategorieUpdate,
  Transaction,
  TransactionCreate,
  TransactionUpdate,
  StatistiqueMensuelle,
  StatistiqueCategorie,
  TransactionFiltersState,
} from '../types';

const API_BASE_URL = 'http://localhost:8001';

// --- Categories API ---
export async function fetchCategories(): Promise<Categorie[]> {
  const res = await fetch(`${API_BASE_URL}/categories`);
  if (!res.ok) throw new Error('Erreur lors du chargement des catégories');
  return res.json();
}

export async function createCategory(category: CategorieCreate): Promise<Categorie> {
  const res = await fetch(`${API_BASE_URL}/categories`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(category),
  });
  if (!res.ok) {
    const errorData = await res.json().catch(() => ({ detail: 'Erreur lors de la création' }));
    throw new Error(errorData.detail || 'Erreur lors de la création de la catégorie');
  }
  return res.json();
}

export async function updateCategory(id: number, category: CategorieUpdate): Promise<Categorie> {
  const res = await fetch(`${API_BASE_URL}/categories/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(category),
  });
  if (!res.ok) throw new Error('Erreur lors de la modification de la catégorie');
  return res.json();
}

export async function deleteCategory(id: number): Promise<void> {
  const res = await fetch(`${API_BASE_URL}/categories/${id}`, {
    method: 'DELETE',
  });
  if (!res.ok) throw new Error('Erreur lors de la suppression de la catégorie');
}

// --- Transactions API ---
export async function fetchTransactions(filters?: TransactionFiltersState): Promise<Transaction[]> {
  const params = new URLSearchParams();
  if (filters) {
    if (filters.categorie_id) params.append('categorie_id', filters.categorie_id.toString());
    if (filters.type) params.append('type', filters.type);
    if (filters.start_date) params.append('start_date', filters.start_date);
    if (filters.end_date) params.append('end_date', filters.end_date);
    if (filters.search) params.append('search', filters.search);
  }

  const url = `${API_BASE_URL}/transactions${params.toString() ? '?' + params.toString() : ''}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('Erreur lors du chargement des transactions');
  return res.json();
}

export async function createTransaction(transaction: TransactionCreate): Promise<Transaction> {
  const res = await fetch(`${API_BASE_URL}/transactions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(transaction),
  });
  if (!res.ok) {
    const errorData = await res.json().catch(() => ({ detail: 'Erreur' }));
    throw new Error(errorData.detail || 'Erreur lors de la création de la transaction');
  }
  return res.json();
}

export async function updateTransaction(id: number, transaction: TransactionUpdate): Promise<Transaction> {
  const res = await fetch(`${API_BASE_URL}/transactions/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(transaction),
  });
  if (!res.ok) throw new Error('Erreur lors de la modification de la transaction');
  return res.json();
}

export async function deleteTransaction(id: number): Promise<void> {
  const res = await fetch(`${API_BASE_URL}/transactions/${id}`, {
    method: 'DELETE',
  });
  if (!res.ok) throw new Error('Erreur lors de la suppression de la transaction');
}

// --- Statistics API ---
export async function fetchMonthlyStats(): Promise<StatistiqueMensuelle[]> {
  const res = await fetch(`${API_BASE_URL}/statistiques/mensuelles`);
  if (!res.ok) throw new Error('Erreur lors du chargement des statistiques mensuelles');
  return res.json();
}

export async function fetchCategoryStats(): Promise<StatistiqueCategorie[]> {
  const res = await fetch(`${API_BASE_URL}/statistiques/categories`);
  if (!res.ok) throw new Error('Erreur lors du chargement des statistiques par catégorie');
  return res.json();
}
