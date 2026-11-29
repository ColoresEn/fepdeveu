"use client";

import { Genre } from "@/types/Movie.interface";
import GenreItem from "@/components/movies/GenreItem";
import { loadGenresPreview } from "@/actions/movies";
import { useEffect, useState } from "react";

const GenresPage = () => {
  const [categories, setCategories] = useState<Genre[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await loadGenresPreview();
        setCategories(data || []);
      } catch (error) {
        console.error('Failed to load genres:', error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  if (loading) {
    return (
      <main className="min-h-screen ">
        <div className="flex h-screen items-center justify-center">
          <div className="text-zinc-400">Loading...</div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white sm:text-4xl">Films by Genres</h1>
          <p className="mt-2 text-zinc-400">
            Explora películas por tu género favorito
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {categories.map((genre) => (
            <GenreItem genre={genre} key={genre.id} />
          ))}
        </div>
      </div>
    </main>
  );
};

export default GenresPage;