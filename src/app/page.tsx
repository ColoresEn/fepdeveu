"use client";

import Link from "next/link";
import {
  Clapperboard,
  ListEnd,
  Search,
  UserRound,
  UserRoundPlus,
  MessageCircle,
  Film,
  Star,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import MovieCard from "@/components/movies/MovieCard";
import GenreItem from "@/components/movies/GenreItem";
import { Movie, Genre } from "@/types/Movie.interface";
import { loadTrendingMoviesPreview, loadGenresPreview } from "@/actions/movies";
import { useEffect, useState } from "react";

const sections = [
  {
    href: "/movies",
    icon: Clapperboard,
    title: "Trends",
    description:
      "Las películas más populares del momento, actualizadas cada día desde la API de TMDB.",
  },
  {
    href: "/categories",
    icon: ListEnd,
    title: "Categories",
    description:
      "Explora el catálogo por géneros: acción, comedia, terror, ciencia ficción y muchos más.",
  },
  {
    href: "/search",
    icon: Search,
    title: "Search",
    description:
      "Busca cualquier película por título y accede directamente a su ficha completa.",
  },
  {
    href: "/login",
    icon: UserRound,
    title: "Sign In",
    description:
      "Inicia sesión con tu cuenta o mediante Google / GitHub para una experiencia personalizada.",
  },
  {
    href: "/register",
    icon: UserRoundPlus,
    title: "Sign Up",
    description:
      "Crea tu cuenta gratuita en segundos y empieza a explorar millones de películas.",
  },
  {
    href: "/contact",
    icon: MessageCircle,
    title: "Contact",
    description:
      "¿Dudas o sugerencias? Envíanos un mensaje y te responderemos lo antes posible.",
  },
];

export default function HomePage() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [genres, setGenres] = useState<Genre[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [moviesData, genresData] = await Promise.all([
          loadTrendingMoviesPreview(),
          loadGenresPreview()
        ]);
        setMovies(moviesData || []);
        setGenres(genresData || []);
      } catch (error) {
        console.error('Failed to load data:', error);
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
          <div className="text-slate-400">Loading...</div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen ">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-800 bg-gradient-to-b from-slate-900/50 to-slate-950">
        <div className="absolute inset-0 bg-[url('/img/pnglogoxs.fw.png')] bg-cover bg-center opacity-5 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
              Millones de películas para explorar
            </h1>
            <p className="mt-6 text-lg text-slate-400 sm:text-xl">
              Descubre las películas{" "}
              <span className="text-yellow-400">trending topic</span> del momento con
              información completa: título, overview, popularidad, presupuesto, fecha de
              estreno, votos, idioma original, género y películas relacionadas.
            </p>
            <div className="mt-10 flex justify-center gap-4">
              <Link href="/search">
                <Button
                  size="lg"
                  className="bg-yellow-500 text-black hover:bg-yellow-400"
                >
                  <Search className="mr-2 h-5 w-5" />
                  Buscar una película
                </Button>
              </Link>
              <Link href="/movies">
                <Button size="lg" variant="outline" className="border-slate-700 text-white hover:bg-slate-800">
                  <Film className="mr-2 h-5 w-5" />
                  Ver tendencias
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trending preview */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Tendencias de hoy
            </h2>
            <p className="mt-2 text-slate-400">
              Las películas más populares del momento
            </p>
          </div>
          <Link
            href="/movies"
            className="hidden sm:inline-flex items-center gap-2 text-sm font-semibold text-yellow-400 hover:text-yellow-300 transition-colors"
          >
            Ver todas <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {movies?.slice(0, 5).map(
            (movie) => movie && <MovieCard movie={movie} key={movie.id} index={movie.id} />
          )}
        </div>
        <div className="mt-6 sm:hidden">
          <Link
            href="/movies"
            className="inline-flex items-center gap-2 text-sm font-semibold text-yellow-400 hover:text-yellow-300 transition-colors"
          >
            Ver todas <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Genres preview */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Films by Genres
            </h2>
            <p className="mt-2 text-slate-400">
              Explora películas por tu género favorito
            </p>
          </div>
          <Link
            href="/categories"
            className="hidden sm:inline-flex items-center gap-2 text-sm font-semibold text-yellow-400 hover:text-yellow-300 transition-colors"
          >
            Ver todos <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {genres?.slice(0, 10).map((genre) => (
            <GenreItem genre={genre} key={genre.id} />
          ))}
        </div>
        <div className="mt-6 sm:hidden">
          <Link
            href="/categories"
            className="inline-flex items-center gap-2 text-sm font-semibold text-yellow-400 hover:text-yellow-300 transition-colors"
          >
            Ver todos <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* All site sections */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            Descubre toda la web
          </h2>
          <p className="mt-2 text-slate-400">
            Cada apartado de la aplicación, en un solo lugar.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sections.map((section) => (
            <Link key={section.href} href={section.href}>
              <div className="group relative overflow-hidden rounded-xl border border-slate-800 bg-slate-900/50 p-6 transition-all duration-300 hover:border-slate-700 hover:bg-slate-900 hover:shadow-xl hover:shadow-black/20">
                <div className="relative z-10">
                  <section.icon className="mb-4 h-8 w-8 text-yellow-400 transition-transform duration-300 group-hover:scale-110" />
                  <h3 className="text-lg font-semibold text-white group-hover:text-yellow-400 transition-colors">
                    {section.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-400 line-clamp-2">
                    {section.description}
                  </p>
                </div>
                <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* About TMDB */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900/50 p-8">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="flex-shrink-0">
              <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-yellow-500/10">
                <Film className="h-10 w-10 text-yellow-400" />
              </div>
            </div>
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-xl font-bold text-white">Powered by TMDB</h3>
              <p className="mt-2 text-sm text-slate-400">
                Esta aplicación usa la API pública{" "}
                <span className="text-slate-300">&ldquo;api.themoviedb.org&rdquo;</span> para obtener la información de cada
                película y sus pósters. Desde ahí puedes navegar por el catálogo y explorar sus
                características.
              </p>
              <div className="mt-4 flex items-center justify-center gap-2 md:justify-start">
                <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                <span className="text-sm text-slate-300">Puntuación media de los usuarios en cada ficha</span>
              </div>
            </div>
            <Link href="/search" className="flex-shrink-0">
              <Button className="bg-yellow-500 text-black hover:bg-yellow-400">
                <Search className="mr-2 h-4 w-4" />
                Buscar
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
