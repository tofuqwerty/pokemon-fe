export interface Pokemon {
  id: number;
  name: string;
  species: string;
  type: string;
  hp: number;
  attack: number;
  defense: number;
  speed: number;
  image_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface PokemonFormData {
  name: string;
  species: string;
  type: string;
  hp: number;
  attack: number;
  defense: number;
  speed: number;
  image?: File | null;
}

export interface PokemonFilters {
  search?: string;
  type?: string;
  page?: number;
  per_page?: number;
}