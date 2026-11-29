"use client";

import { Movie } from "@/types/Movie.interface";
import MovieCard from "@/components/movies/MovieCard";
import { loadTrendingMoviesPreview } from "@/actions/movies";
import { useEffect, useState } from "react";

function MoviesPage() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await loadTrendingMoviesPreview();
        setMovies(data || []);
      } catch (error) {
        console.error('Failed to load movies:', error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-950">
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
          <h1 className="text-3xl font-bold text-white sm:text-4xl">Trends</h1>
          <p className="mt-2 text-zinc-400">
            Las películas más populares del momento
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {movies.map((movie, index) => (
            <MovieCard movie={movie} key={movie.id} index={index} />
          ))}
        </div>
      </div>
    </main>
  );
}

export default MoviesPage;