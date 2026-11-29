import { api } from "@/lib/axios";
import MovieSwiper from "@/components/movies/MovieSwiper";
import Image from "next/image";
import { getMovieById, getRelatedMoviesId } from "@/actions/movies";
import {
  ArrowLeft,

} from "lucide-react";
import Link from "next/link";
async function MovieDetailsPage({ params }: any) {
  const { id } = await params;

  const movie = await getMovieById(id);
  if (!movie) {
    return (
      <div>
        <h2> No existe esa pelicula</h2>
      </div>
    );
  }

  const relatedMovies = await getRelatedMoviesId(id);
 

  const namesCat = movie?.genres?.map((genre: any) => (
    <li key={genre.id}>
      <h6 id={`id${genre.id}`} className="category-title">
        {genre.name}
      </h6>
    </li>
  ));

  return (
      
    
     <div className="min-h-screen bg-slate-950">
        <Link className="movies-back-link" href="/movies">
        <span><ArrowLeft aria-hidden="true" /> Back to trends</span>
      </Link>
      {movie && (
        <div className="row text-zinc-900 ">
          <div className="flex w-full m-2 md:max-w-2xl md:px-2 lg:max-w-4xl">
            <div className="relative flex w-full items-center overflow-hidden rounded-md bg-white px-2  shadow-2xl sm:px-2  md:p-4 lg:p-6">
              <div className="flex min-h-full items-stretch justify-center  text-center md:items-center md:px-2 lg:px-4">
                <div className="grid w-full grid-cols-1 items-start gap-y-8 gap-x-6 sm:grid-cols-12 lg:gap-x-8">
                  <div className="aspect-w-2 aspect-h-3 overflow-hidden rounded-lg sm:col-span-4 lg:col-span-5 mx-auto border-gray-900 shadow-md shadow-black ">
                    <Image
                      src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                      width="320"
                      alt={movie.title}
                      height="320"
                      key={movie.id}
                      className="object-cover object-center "
                    />
                  </div>
                  <div className="sm:col-span-8 lg:col-span-7 ">
                    <div className="flex text-left">
                      <h3 className="text-2xl font-bold text-sky-600 sm:pr-12">
                        {movie.original_title}
                      </h3>
                      <span className="movieDetail-score text-green-600 text-lg font-semibold">
                        {" "}
                        {movie.vote_average}
                      </span>
                    </div>
                    <h5 className="font-bold  sm:pr-12 text-left">
                      {movie.overview}
                    </h5>
                    <br />
                    <h6>
                      <span>Popularity: </span>
                      {movie.popularity}
                    </h6>
                    <h6>
                      <span>Budget: </span>
                      {movie.budget}
                    </h6>
                    <h6>
                      <span>Release: </span>
                      {movie.status}
                    </h6>
                    <h6>{movie.adult}</h6>

                    <h6>
                      <span>Vote counts: </span>
                      {movie.vote_count}
                    </h6>
                    <h6>
                      <span>Original languaje: </span>
                      {movie.original_language}
                    </h6>
                    <h6>
                      {" "}
                      <span>Genre: </span>
                    </h6>
                    {namesCat && <ul className="lista1">{...namesCat}</ul>}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {relatedMovies?.length === 0 ? (
            <div></div>
          ) : (
             <div className="bg-white/5 backdrop-blur-sm">
              <h1>Related Movies</h1>
              <MovieSwiper relatedMovies={relatedMovies} />
            </div>
          )}
        </div>
      )}
    </div>
   
  );
}

export default MovieDetailsPage;
