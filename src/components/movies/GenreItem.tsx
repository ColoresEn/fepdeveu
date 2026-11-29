"use client";
import Link from "next/link";
import { Genre } from "@/types/Movie.interface";

type Props = {
  genre: Genre;
};

const genreColors: Record<number, string> = {
  28: "bg-red-500",
  12: "bg-blue-500",
  16: "bg-green-500",
  35: "bg-purple-500",
  80: "bg-pink-500",
  99: "bg-orange-500",
  18: "bg-yellow-500",
  10751: "bg-cyan-500",
  14: "bg-indigo-500",
  36: "bg-emerald-500",
  27: "bg-teal-500",
  10402: "bg-rose-500",
  9648: "bg-violet-500",
  10749: "bg-amber-500",
  878: "bg-lime-500",
  10770: "bg-sky-500",
  53: "bg-fuchsia-500",
  10752: "bg-red-600",
  37: "bg-slate-500",
};

const GenreItem = ({ genre }: Props) => {
  const colorClass = genreColors[genre.id] || "bg-zinc-500";

  return (
    <Link
      href={`/categories/${genre.id}`}
      className="group block"
    >
      <div className="relative overflow-hidden rounded-xl bg-zinc-900 p-6 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-black/30">
        <div className={`absolute -right-4 -top-4 h-24 w-24 rounded-full ${colorClass} opacity-20 blur-2xl transition-opacity duration-300 group-hover:opacity-30`} />
        <div className="relative">
          <div className={`mb-3 inline-block h-2 w-2 rounded-full ${colorClass}`} />
          <h3 className="text-sm font-semibold text-white transition-colors group-hover:text-zinc-200">
            {genre.name}
          </h3>
        </div>
      </div>
    </Link>
  );
};

export default GenreItem;
