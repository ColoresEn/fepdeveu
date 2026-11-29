import { Suspense } from "react";
import MovieDetails from "./MovieDetails";

export default function MovieDetailsPage({ params }: any) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-950">Loading...</div>}>
      <MovieDetails params={params} />
    </Suspense>
  );
}
