import Image from "next/image";
import { fetchMovieDetails } from "@/lib/tmdb";

export default async function MoviePage(props: {
  params: Promise<{ id: string }>;
}) {

  const { id } = await props.params;


  const movie = await fetchMovieDetails(id);

  return (
    <div className="max-w-5xl mx-auto p-4 mt-10">
      <h1 className="text-3xl font-bold mb-4">{movie.title}</h1>
      {movie.poster_path && (
        <Image
          src={`https://image.tmdb.org/t/p/w780${movie.poster_path}`}
          alt={movie.title}
          width={780}
          height={1170}
          className="rounded-2xl shadow-lg"
          priority
        />
      )}
      <p className="mt-6 text-lg leading-relaxed text-gray-300">
        {movie.overview}
      </p>
      <p className="mt-4 text-sm text-gray-400">
        ⭐ {movie.vote_average?.toFixed(1)} | 📅 {movie.release_date}
      </p>
    </div>
  );
}
