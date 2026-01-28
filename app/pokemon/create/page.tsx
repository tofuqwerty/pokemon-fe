'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { pokemonSchema, PokemonFormData } from '@/schema/pokemon';
import { pokemonService } from '@/lib/pokemon';

export default function CreatePokemonPage() {
  const router = useRouter();
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState<string>('');

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
  } = useForm<PokemonFormData>({
    // Temporarily disabled zodResolver due to type inference issue
    // resolver: zodResolver(pokemonSchema),
  });

  const imageFile = watch('image');
  
  useEffect(() => {
    if (imageFile) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(imageFile);
    }
  }, [imageFile]);

  const onSubmit = async (data: PokemonFormData) => {
    setIsLoading(true);
    setError('');

    // Manual validation
    try {
      pokemonSchema.parse(data);
    } catch (err) {
      setError('Please check all fields are valid');
      setIsLoading(false);
      return;
    }

    try {
      const formData = new FormData();
      formData.append('name', data.name);
      formData.append('species', data.species);
      formData.append('type', data.type);
      formData.append('hp', data.hp.toString());
      formData.append('attack', data.attack.toString());
      formData.append('defense', data.defense.toString());
      formData.append('speed', data.speed.toString());

      if (data.image) {
        formData.append('image', data.image);
      }

      await pokemonService.create(formData);
      router.push('/pokemon');
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message || 'Failed to create pokemon');
      } else {
        setError('Failed to create pokemon');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-4xl mx-auto p-8">
        {/* Header */}
        <div className="mb-6">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-slate-600 hover:text-slate-900 mb-4 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Dashboard
          </button>
          <h1 className="text-3xl font-bold text-slate-900">Create New Pokémon</h1>
          <p className="text-slate-600 mt-1">Add a new Pokémon to your collection</p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <form onSubmit={handleSubmit(onSubmit)} className="p-8 space-y-8">
            {error && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm text-red-600">{error}</p>
              </div>
            )}

            {/* Image Upload */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-3">
                Pokémon Image
              </label>
              {imagePreview && (
                <div className="mb-4">
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="w-48 h-48 object-contain rounded-lg border-2 border-slate-200 bg-slate-50 mx-auto"
                  />
                </div>
              )}
              <div className="relative">
                <input
                  type="file"
                  accept="image/*"
                  {...register('image', {
                    onChange: (e) => {
                      const files = e.target.files;
                      if (files && files.length > 0) {
                        setValue('image', files[0]);
                      }
                    }
                  })}
                  className="hidden"
                  id="image-upload"
                />
                <label
                  htmlFor="image-upload"
                  className="flex items-center justify-center gap-3 px-6 py-4 bg-slate-50 hover:bg-slate-100 border-2 border-dashed border-slate-300 rounded-lg cursor-pointer transition-colors"
                >
                  <svg className="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                  <span className="text-slate-600 font-medium">Click to upload image</span>
                </label>
              </div>
              {errors.image && (
                <p className="mt-2 text-sm text-red-600">{errors.image.message as string}</p>
              )}
            </div>

            {/* Basic Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">
                  Name *
                </label>
                <input
                  id="name"
                  type="text"
                  {...register('name')}
                  className="w-full px-4 py-3 bg-white border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="Pikachu"
                />
                {errors.name && (
                  <p className="mt-2 text-sm text-red-600">{errors.name.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="species" className="block text-sm font-medium text-slate-700 mb-2">
                  Species *
                </label>
                <input
                  id="species"
                  type="text"
                  {...register('species')}
                  className="w-full px-4 py-3 bg-white border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="Mouse Pokémon"
                />
                {errors.species && (
                  <p className="mt-2 text-sm text-red-600">{errors.species.message}</p>
                )}
              </div>

              <div className="md:col-span-2">
                <label htmlFor="type" className="block text-sm font-medium text-slate-700 mb-2">
                  Type *
                </label>
                <input
                  id="type"
                  type="text"
                  {...register('type')}
                  className="w-full px-4 py-3 bg-white border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="Electric"
                />
                {errors.type && (
                  <p className="mt-2 text-sm text-red-600">{errors.type.message}</p>
                )}
              </div>
            </div>

            {/* Stats */}
            <div>
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Base Stats</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div>
                  <label htmlFor="hp" className="block text-sm font-medium text-slate-700 mb-2">
                    HP *
                  </label>
                  <input
                    id="hp"
                    type="number"
                    {...register('hp', { valueAsNumber: true })}
                    className="w-full px-4 py-3 bg-white border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all font-mono"
                    placeholder="100"
                  />
                  {errors.hp && (
                    <p className="mt-2 text-sm text-red-600">{errors.hp.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="attack" className="block text-sm font-medium text-slate-700 mb-2">
                    Attack *
                  </label>
                  <input
                    id="attack"
                    type="number"
                    {...register('attack', { valueAsNumber: true })}
                    className="w-full px-4 py-3 bg-white border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all font-mono"
                    placeholder="55"
                  />
                  {errors.attack && (
                    <p className="mt-2 text-sm text-red-600">{errors.attack.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="defense" className="block text-sm font-medium text-slate-700 mb-2">
                    Defense *
                  </label>
                  <input
                    id="defense"
                    type="number"
                    {...register('defense', { valueAsNumber: true })}
                    className="w-full px-4 py-3 bg-white border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all font-mono"
                    placeholder="40"
                  />
                  {errors.defense && (
                    <p className="mt-2 text-sm text-red-600">{errors.defense.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="speed" className="block text-sm font-medium text-slate-700 mb-2">
                    Speed *
                  </label>
                  <input
                    id="speed"
                    type="number"
                    {...register('speed', { valueAsNumber: true })}
                    className="w-full px-4 py-3 bg-white border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all font-mono"
                    placeholder="90"
                  />
                  {errors.speed && (
                    <p className="mt-2 text-sm text-red-600">{errors.speed.message}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4 pt-6">
              <button
                type="button"
                onClick={() => router.back()}
                className="flex-1 px-6 py-3 bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 rounded-lg font-medium transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isLoading}
                className="flex-1 px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-lg font-medium transition-colors disabled:cursor-not-allowed"
              >
                {isLoading ? 'Creating...' : 'Create Pokémon'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}