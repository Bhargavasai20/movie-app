export interface TMDBMovie {
  id: number;
  title: string;
  overview: string;
  backdrop_path: string | null;
  poster_path: string | null;
  release_date: string;
  vote_average: number;
  popularity: number;
}

export interface TMDBListResponse {
  page: number;
  results: TMDBMovie[];
}
