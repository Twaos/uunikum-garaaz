export interface Car {
  id: string;
  brand: string;
  model: string;
  year: number;
  country: string;
  isFavorite: boolean;
  createdAt: Date;
}

export type FilterType = 'all' | 'favorites';
export type SortType = 'year' | 'brand' | 'model';