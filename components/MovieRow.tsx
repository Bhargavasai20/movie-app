"use client";
import Image from "next/image";
import Link from "next/link";
import { TMDBMovie } from "../types/tmdb";

export default function MovieRow({
  movies,
  categoryTitle,
}: {
  movies: TMDBMovie[];
  categoryTitle: string;
}) {
  return (
    <section className="my-8">
      <h2 className="text-xl text-white font-semibold px-4 mb-2">
        {categoryTitle}
      </h2>
      <div className="flex overflow-x-auto space-x-4 px-4 scrollbar-hide">
        {movies.map((movie) => (
          <Link
            key={movie.id}
            href={`/movie/${movie.id}`}
            className="w-40 flex-shrink-0"
          >
            <div className="relative w-full h-60 bg-slate-700 rounded">
              {movie.poster_path && (
                <Image
                  src={`https://image.tmdb.org/t/p/w342${movie.poster_path}`}
                  alt={movie.title}
                  fill
                  className="rounded object-cover"
                />
              )}
            </div>
            <p className="mt-2 text-white text-sm truncate">{movie.title}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
