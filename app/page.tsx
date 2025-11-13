import { fetchTrending } from "../lib/tmdb";
import HeroBanner from "../components/HeroBanner";
import MovieRow from "../components/MovieRow";

export default async function HomePage() {
  const data = await fetchTrending();
  const movies = data.results;
  const hero = movies[0];

  return (
    <div>
      <HeroBanner movie={hero} />
      <div className="max-w-7xl mx-auto">
        <MovieRow movies={movies.slice(1, 11)} categoryTitle="Trending Now" />
        <MovieRow
          movies={movies.slice(11, 21)}
          categoryTitle="More to Explore"
        />
      </div>
    </div>
  );
}
