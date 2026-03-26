import MovieCard from "./MovieCard";

export default function MovieGrid({ movies, imageBaseUrl }) {
  return (
    <div className="movie-grid">
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          imageBaseUrl={imageBaseUrl}
        />
      ))}
    </div>
  );
}