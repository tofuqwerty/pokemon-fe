import { api } from './api';
import { Pokemon, PokemonFilters } from '@/@types/pokemon';
import { PaginatedResponse } from '@/@types/api';

const OBJECT_STORAGE_URL = process.env.NEXT_PUBLIC_OBJECT_STORAGE_URL || '';
const OBJECT_BUCKET_NAME = process.env.NEXT_PUBLIC_OBJECT_BUCKET_NAME || '';

export const pokemonService = {
  getAll: async (filters?: PokemonFilters) => {
    const params = new URLSearchParams();
    
    if (filters?.search) params.append('search', filters.search);
    if (filters?.type) params.append('type', filters.type);
    if (filters?.page) params.append('page', filters.page.toString());
    if (filters?.per_page) params.append('per_page', filters.per_page.toString());

    const queryString = params.toString();
    const url = `/pokemons${queryString ? `?${queryString}` : ''}`; // Changed to /pokemons (plural)
    
    return api.get<PaginatedResponse<Pokemon>>(url);
  },

  getById: async (id: number) => {
    return api.get<Pokemon>(`/pokemons/${id}`); // Changed to /pokemons
  },

  create: async (data: FormData) => {
    return api.postFormData<Pokemon>('/pokemons', data); // Changed to /pokemons
  },

  update: async (id: number, data: FormData) => {
    data.append('_method', 'PUT');
    return api.postFormData<Pokemon>(`/pokemons/${id}`, data); // Changed to /pokemons
  },

  delete: async (id: number) => {
    return api.delete<void>(`/pokemons/${id}`); // Changed to /pokemons
  },

  getImageUrl: (imagePath: string | null): string => {
    if (!imagePath) return '/placeholder-pokemon.png';
    if (imagePath.startsWith('http')) return imagePath;
    return `${OBJECT_STORAGE_URL}/${OBJECT_BUCKET_NAME}/${imagePath}`;
  },
};