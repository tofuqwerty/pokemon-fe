import { z } from 'zod';

// Pokemon Create/Update Schema
export const pokemonSchema = z.object({
  name: z
    .string()
    .min(1, 'Name is required')
    .max(100, 'Name must be less than 100 characters'),
  species: z
    .string()
    .min(1, 'Species is required')
    .max(100, 'Species must be less than 100 characters'),
  type: z
    .string()
    .min(1, 'Type is required')
    .max(50, 'Type must be less than 50 characters'),
  hp: z.preprocess(
    (val) => (val === '' ? undefined : Number(val)),
    z.number().int('HP must be an integer').min(1, 'HP must be at least 1').max(999, 'HP must be less than 1000')
  ),
  attack: z.preprocess(
    (val) => (val === '' ? undefined : Number(val)),
    z.number().int('Attack must be an integer').min(1, 'Attack must be at least 1').max(999, 'Attack must be less than 1000')
  ),
  defense: z.preprocess(
    (val) => (val === '' ? undefined : Number(val)),
    z.number().int('Defense must be an integer').min(1, 'Defense must be at least 1').max(999, 'Defense must be less than 1000')
  ),
  speed: z.preprocess(
    (val) => (val === '' ? undefined : Number(val)),
    z.number().int('Speed must be an integer').min(1, 'Speed must be at least 1').max(999, 'Speed must be less than 1000')
  ),
  image: z
    .instanceof(File)
    .optional()
    .refine(
      (file) => {
        if (!file) return true;
        return file.size <= 5 * 1024 * 1024; // 5MB
      },
      { message: 'Image must be less than 5MB' }
    )
    .refine(
      (file) => {
        if (!file) return true;
        return ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'].includes(file.type);
      },
      { message: 'Only .jpg, .jpeg, .png and .webp formats are supported' }
    ),
});

export type PokemonFormData = z.infer<typeof pokemonSchema>;