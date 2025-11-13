const BASE_URL = "https://api.themoviedb.org/3";

export async function fetchTrending() {
  const res = await fetch(`${BASE_URL}/trending/movie/week?language=en-US`, {
    headers: { Authorization: `Bearer ${process.env.TMDB_READ_ACCESS_TOKEN}` },
    next: { revalidate: 60 },
  });
  if (!res.ok) throw new Error("Failed to fetch trending movies");
  return res.json();
}

export async function fetchMovieDetails(id: string) {
  const res = await fetch(`${BASE_URL}/movie/${id}?language=en-US`, {
    headers: { Authorization: `Bearer ${process.env.TMDB_READ_ACCESS_TOKEN}` },
  });
  if (!res.ok) throw new Error("Failed to fetch movie details");
  return res.json();
}
