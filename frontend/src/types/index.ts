export interface Categorie {
  id: number;
  nom: string;
  couleur: string;
}

export interface CategorieCreate {
  nom: string;
  couleur: string;
}

export interface CategorieUpdate {
  nom?: string;
  couleur?: string;
}

export interface Transaction {
  id: number;
  montant: number;
  type: 'revenu' | 'dépense';
  categorie_id: number;
  date: string;
  note?: string;
  categorie?: Categorie;
}

export interface TransactionCreate {
  montant: number;
  type: 'revenu' | 'dépense';
  categorie_id: number;
  date: string;
  note?: string;
}

export interface TransactionUpdate {
  montant?: number;
  type?: 'revenu' | 'dépense';
  categorie_id?: number;
  date?: string;
  note?: string;
}

export interface StatistiqueMensuelle {
  mois: string;
  revenus: number;
  depenses: number;
  solde: number;
}

export interface StatistiqueCategorie {
  categorie_id: number;
  categorie_nom: string;
  couleur: string;
  total: number;
}

export interface TransactionFiltersState {
  categorie_id?: number | '';
  type?: string;
  start_date?: string;
  end_date?: string;
  search?: string;
}
