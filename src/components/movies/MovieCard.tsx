"use client";
import Link from "next/link";
import Image from "next/image";
import { Movie } from "@/types/Movie.interface";

interface MovieCardProps {
  movie: Movie;
  index: number;
}

function MovieCard({ movie, index }: MovieCardProps) {
  if (!movie) return null;

  return (
    <Link
      href={`/movies/${movie.id}`}
      className="group relative block overflow-hidden rounded-xl bg-zinc-900 transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-black/40"
    >
      <div className="aspect-[2/3] overflow-hidden bg-zinc-800">
        <Image
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
          width={320}
          height={480}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full transition-transform duration-300 group-hover:translate-y-0">
        <h3 className="text-sm font-semibold text-white line-clamp-2">
          {movie.title}
        </h3>
        {movie.vote_average && (
          <div className="mt-2 flex items-center gap-1 text-xs text-yellow-400">
            <span>★</span>
            <span>{movie.vote_average.toFixed(1)}</span>
          </div>
        )}
      </div>
    </Link>
  );
}

export default MovieCard;
