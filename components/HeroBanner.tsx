import Image from "next/image";
import Link from "next/link";
import { TMDBMovie } from "../types/tmdb";

export default function HeroBanner({ movie }: { movie: TMDBMovie }) {
  const img = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
    : null;

  return (
    <section className="relative h-[60vh] md:h-[70vh] w-full">
      {img && (
        <Image
          src={img}
          alt={movie.title}
          fill
          priority
          style={{ objectFit: "cover" }}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent" />
      <div className="absolute bottom-10 left-10 text-white max-w-lg">
        <h1 className="text-4xl font-bold">{movie.title}</h1>
        <p className="mt-4 line-clamp-3">{movie.overview}</p>
        <Link
          href={`/movie/${movie.id}`}
          className="mt-6 inline-block bg-white text-black px-4 py-2 rounded"
        >
          View Details
        </Link>
      </div>
    </section>
  );
}
